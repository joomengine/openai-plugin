import { lstat, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { parseArgs } from 'node:util';
import { setTimeout as pause } from 'node:timers/promises';
import { prepareHost } from './bootstrap.mjs';

const emit = value => console.log(JSON.stringify(value));
const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
// Allow up to three minutes for large JCB discovery responses. Start long-running
// mutations with operation_start and poll operation_status on this same session.
const requestOptions = { timeout: 180_000 };

function report(error) {
  const message = String(error?.message ?? error).slice(0, 2000);
  emit({ ok: false, error: message });
  process.exitCode = 1;
}

async function list(client, request) {
  const { match = '', details = false } = request;
  if (typeof match !== 'string' || typeof details !== 'boolean') {
    throw new Error('list expects an optional string match and boolean details.');
  }
  const tools = [];
  const seen = new Set();
  let cursor;
  do {
    if (seen.has(cursor)) throw new Error('The server repeated a tools/list cursor.');
    seen.add(cursor);
    const page = await client.listTools({ cursor }, requestOptions);
    for (const tool of page.tools) {
      if (tool.name.includes(match)) tools.push(details ? tool : tool.name);
    }
    cursor = page.nextCursor;
  } while (cursor);
  return { tools };
}

async function call(client, request) {
  const { name, arguments: args = {} } = request;
  if (typeof name !== 'string' || !name || !isObject(args)) {
    throw new Error('call requires a tool name and an optional arguments object.');
  }
  const result = await client.callTool({ name, arguments: args }, undefined, requestOptions);
  if (result.isError) {
    const detail = result.content?.find(item => item.type === 'text')?.text;
    throw new Error(detail ? name + ': ' + detail : name + ' returned isError.');
  }
  return { result };
}

async function data(client, name, args) {
  const { result } = await call(client, { name, arguments: args });
  if (result.structuredContent) return result.structuredContent;
  if (result.content?.length !== 1 || result.content[0].type !== 'text') return result;
  const text = result.content[0].text;
  try { return JSON.parse(text); } catch { return text; }
}

async function waitFor(client, id) {
  if (typeof id !== 'string' || !id) throw new Error('An operation ID is required.');
  let interval = 300;
  const deadline = Date.now() + 20 * 60_000;
  for (;;) {
    let status;
    try { status = await data(client, 'operation_status', { id }); }
    catch { throw new Error('Unable to poll operation ' + id + '. Resume with op wait on this session.'); }
    if (status.id !== id) throw new Error('Unexpected operation ID.');
    if (status.state === 'succeeded') return status.result;
    if (status.state === 'failed') throw new Error(status.tool + ' failed. ' + status.error);
    if (status.state !== 'running') throw new Error('Unrecognised operation state for ' + id);
    if (Date.now() >= deadline) throw new Error('Operation ' + id + ' is still running. Resume with op wait on this session.');
    await pause(interval);
    interval = Math.min(interval * 2, 3000);
  }
}

// This client is optional. Only the three public routing choices leave the host.
async function guide(require, Client, { op, ...args }) {
  const choices = new Map([
    ['source', ['fresh','deployment','site','existing']],
    ['environment', ['playground','desktop','docker','joomla']],
    ['browserAvailable', [true,false]],
  ]);
  for (const [key, value] of Object.entries(args)) {
    if (!choices.get(key)?.includes(value)) throw new Error('Only public workspace routing options are accepted.');
  }
  const { StreamableHTTPClientTransport } = require('@modelcontextprotocol/sdk/client/streamableHttp.js');
  const client = new Client({ name: 'joomengine-guide-client', version: '0.4.2' });
  const url = new URL('https://mcp.joomengine.org/mcp');
  try {
    const transport = new StreamableHTTPClientTransport(url, {
      fetch: (input, init) => fetch(input, { ...init, redirect: 'error' }),
    });
    await client.connect(transport);
    return await data(client, 'playground_guide', args);
  } finally { await client.close(); }
}

function checkName(filename, suffix) {
  if (typeof filename !== 'string' || !suffix.test(filename) || /[<>:"/\\|?*\u0000-\u001f\u007f]/.test(filename)
      || Buffer.byteLength(filename) > 240 || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])\./i.test(filename)) {
    throw new Error('Use a plain filename in the private artifact directory.');
  }
}

async function openWorkspace(run, request, env) {
  if (Object.keys(request).some(key => !['op','filename'].includes(key))) throw new Error('open accepts only an optional ZIP or JSON filename.');
  if (env.JOOMENGINE_BROWSER_ENDPOINT || env.JOOMENGINE_PROFILE_DIR) {
    throw new Error('For an attached or persistent workspace use workspace_attach or workspace_open with the selected site explicitly.');
  }
  if (!Object.hasOwn(request, 'filename')) {
    return { workspace: await run('workspace_open', { deployId: 'jcb-mcp' }) };
  }
  const { filename } = request;
  checkName(filename, /\.(zip|json)$/i);
  const path = join(env.JOOMENGINE_ARTIFACT_DIR, filename);
  const stat = await lstat(path);
  if (!stat.isFile() || !stat.size) throw new Error('Expected an existing, non-empty regular file.');
  if (/\.json$/i.test(filename)) {
    let document;
    try { document = JSON.parse(await readFile(path, 'utf8')); }
    catch { throw new Error('Cannot parse the supplied deployment JSON.'); }
    if (!isObject(document)) throw new Error('Expected a deployment JSON object.');
    return { workspace: await run('workspace_open', { document }) };
  }
  await run('workspace_open', { idle: true });
  const receipt = await run('artifact_load', { filename, kind: 'site' });
  const result = await run('site_restore', { id: receipt.id });
  if (!result.restored || (result.sha256 && result.sha256 !== receipt.sha256)) {
    throw new Error('Restoration was not confirmed. Inspect the open site and keep the input archive.');
  }
  await run('artifact_release', { id: receipt.id }).catch(() => {});
  return { restored: true, filename, sha256: receipt.sha256, workspace: await run('workspace_info') };
}

async function saveSite(run, request, env) {
  if (Object.keys(request).some(key => !['op','filename'].includes(key))) throw new Error('export expects a ZIP filename.');
  checkName(request.filename, /\.zip$/i);
  // The server also performs an atomic no-overwrite check after transfer.
  const exists = await lstat(join(env.JOOMENGINE_ARTIFACT_DIR, request.filename)).catch(error => {
    if (error.code !== 'ENOENT') throw error;
  });
  if (exists) throw new Error('File already exists. Choose an unused export filename.');
  const archive = await run('site_export', { format: 'bundle' });
  try {
    const saved = await run('artifact_save', { id: archive.id, filename: request.filename });
    if (!saved.size || archive.size !== saved.size || !/^[0-9a-f]{64}$/.test(saved.sha256) || archive.sha256 !== saved.sha256) {
      throw new Error('The saved archive does not match the site export. Keep the workspace open.');
    }
    return { saved, reopen: 'https://playground.joomengine.org/?start=0', action: 'Expand controls → Upload → choose the ZIP once → Admin → Component Builder' };
  } finally {
    await run('artifact_release', { id: archive.id }).catch(() => {});
  }
}

async function main() {
  const { values } = parseArgs({ options: { prefix: { type: 'string' }, browser: { type: 'boolean', default: false } } });
  const prepared = await prepareHost(values);
  const packageDir = join(prepared.prefix, 'node_modules', '@joomengine', 'mcp');
  const manifestPath = join(packageDir, 'package.json');
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
  const require = createRequire(manifestPath);
  const { Client } = require('@modelcontextprotocol/sdk/client/index.js');
  const { StdioClientTransport } = require('@modelcontextprotocol/sdk/client/stdio.js');
  const env = {};
  // The SDK also supplies its standard child environment. HTTP listener credentials
  // are unnecessary on stdio. Keep the host's other credentials out of the child.
  for (const key of [
    'JOOMENGINE_ARTIFACT_DIR', 'JOOMENGINE_BROWSER_ENDPOINT', 'JOOMENGINE_CHROMIUM_PATH',
    'JOOMENGINE_COMPOSER_SITE', 'JOOMENGINE_HEADED', 'JOOMENGINE_MCP_COMPOSER_BIN',
    'JOOMENGINE_PLAYGROUND_URL', 'JOOMENGINE_PROFILE_DIR', 'JOOMENGINE_SKILLS_CACHE',
    'JOOMENGINE_SKILLS_OFFLINE', 'PLAYWRIGHT_BROWSERS_PATH', 'XDG_CACHE_HOME',
    'DISPLAY', 'WAYLAND_DISPLAY', 'XDG_RUNTIME_DIR', 'NODE_EXTRA_CA_CERTS',
    'HTTP_PROXY', 'HTTPS_PROXY', 'NO_PROXY', 'http_proxy', 'https_proxy', 'no_proxy', 'NODE_USE_ENV_PROXY',
  ]) {
    if (process.env[key] !== undefined) env[key] = process.env[key];
  }
  Object.assign(env, prepared.env);
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [join(packageDir, manifest.bin['joomengine-playground-mcp'])],
    cwd: prepared.prefix,
    env,
    stderr: 'ignore',
  });
  const client = new Client({ name: 'joomengine-task-session', version: '0.4.2' });
  let input;
  try {
    await client.connect(transport);
    const { tools } = await list(client, { details: true });
    const available = new Set(tools.map(t => t.name));
    const background = new Set(tools.find(t => t.name === 'operation_start')?.inputSchema?.properties?.tool?.enum ?? []);
    const run = async (name, args = {}) => {
      if (!available.has(name) || !isObject(args)) throw new Error('Discover an available tool and pass an arguments object.');
      if (!background.has(name)) return data(client, name, args);
      const op = await data(client, 'operation_start', { tool: name, arguments: args });
      if (!op?.id) throw new Error('Missing operation ID. Inspect operation_status before continuing.');
      return waitFor(client, op.id);
    };
    emit({ ok: true, server: client.getServerVersion(), toolCount: tools.length, prefix: prepared.prefix, artifactDirectory: env.JOOMENGINE_ARTIFACT_DIR });
    input = createInterface({ input: process.stdin, terminal: false });
    for await (const line of input) {
      if (!line.trim()) continue;
      try {
        const request = JSON.parse(line);
        if (!isObject(request)) throw new Error('Expected a JSON object.');
        if (request.op === 'close') break;
        if (request.op === 'list') emit({ ok: true, ...await list(client, request) });
        else if (request.op === 'call') emit({ ok: true, ...await call(client, request) });
        else if (request.op === 'guide') emit({ ok: true, guide: await guide(require, Client, request) });
        else if (request.op === 'run') emit({ ok: true, result: await run(request.name, request.arguments) });
        else if (request.op === 'wait') emit({ ok: true, result: await waitFor(client, request.id) });
        else if (request.op === 'open') emit({ ok: true, ...await openWorkspace(run, request, env) });
        else if (request.op === 'export') emit({ ok: true, ...await saveSite(run, request, env) });
        else throw new Error('Expected op guide, list, call, run, wait, open, export or close.');
      } catch (error) {
        report(error instanceof SyntaxError ? new Error('Invalid JSON command.') : error);
      }
    }
  } finally {
    input?.close();
    await client.close();
  }
  emit({ ok: true, closed: true });
}

main().catch(report);
