import { execFile } from 'node:child_process';
import { createReadStream, createWriteStream } from 'node:fs';
import { lstat, mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { createServer, request } from 'node:http';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, isAbsolute, join } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { promisify } from 'node:util';
import { createBrotliDecompress } from 'node:zlib';

const run = promisify(execFile);
const release = '0.3.0';
const temporary = () => mkdtemp(join(tmpdir(), 'joomengine-'));
const windows = process.platform === 'win32';

async function install(dir, dependency) {
  const args = ['install', '--prefix', dir, '--ignore-scripts', '--no-audit', '--no-fund', '--save-exact', dependency];
  try {
    const options = { cwd: dir, timeout: 240_000, windowsHide: true };
    if (windows) await run(process.execPath, [join(dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js'), ...args], options);
    else await run('npm', args, options);
  } catch {
    throw new Error('Could not install ' + dependency + '. Check npm access or provide an existing installation.');
  }
}

// In a managed runner, send only the browser's project HTTPS traffic to the
// existing loopback proxy. No TLS termination, direct fallback or request log.
async function projectProxy(upstream) {
  const hosts = new Set(['playground.joomengine.org', 'network.joomengine.org',
    'api.joomlacomponentbuilder.com', 'codefloe.com']);
  for (const item of (process.env.JOOMENGINE_PROJECT_HOSTS || '').split(',')) {
    const host = item.trim().toLowerCase();
    if (!host) continue;
    if (!/^(?:[a-z0-9][a-z0-9-]*\.)+[a-z]{2,}$/.test(host)) throw new Error('Expected project hostnames only.');
    hosts.add(host);
  }
  const targets = new Set([...hosts].map(host => host + ':443'));
  const relay = createServer((_, res) => { res.writeHead(403); res.end(); });
  relay.on('connect', (req, browser, head) => {
    browser.on('error', () => browser.destroy());
    if (!targets.has(req.url) || req.headers.host !== req.url) {
      browser.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');
      return;
    }
    const tunnel = request({ method: 'CONNECT', hostname: upstream.hostname,
      port: upstream.port, path: req.url, headers: { Host: req.url }, agent: false });
    tunnel.on('error', () => browser.destroy());
    tunnel.setTimeout(30_000, () => tunnel.destroy());
    tunnel.on('connect', (response, socket, start) => {
      socket.on('error', () => socket.destroy());
      if (response.statusCode !== 200 || browser.destroyed) {
        socket.destroy(); browser.destroy(); return;
      }
      socket.setTimeout(0);
      browser.write('HTTP/1.1 200 Connection Established\r\n\r\n');
      if (head.length) socket.write(head);
      if (start.length) browser.write(start);
      browser.on('close', () => socket.destroy());
      socket.on('close', () => browser.destroy());
      socket.pipe(browser); browser.pipe(socket);
    });
    tunnel.end();
  });
  await new Promise((resolve, reject) => {
    relay.once('error', reject);
    relay.listen(0, '127.0.0.1', resolve);
  });
  relay.unref();
  return 'http://127.0.0.1:' + relay.address().port;
}

// Keep the host's extra CA in a browser-only profile. Do not edit the user's trust store.
async function linuxLauncher(dir, binary, headlessShell) {
  const { NODE_EXTRA_CA_CERTS: pem, HTTPS_PROXY, https_proxy } = process.env;
  const proxy = https_proxy || HTTPS_PROXY;
  const flags = headlessShell ? ['--disable-gpu'] : [];
  if (proxy) {
    const url = new URL(proxy);
    if (url.username || url.password || !['https:', 'http:'].includes(url.protocol)) {
      throw new Error('Use a preconfigured Chromium executable for this proxy.');
    }
    if (pem && url.hostname === '127.0.0.1' && url.protocol === 'http:' &&
        !process.env.JOOMENGINE_PLAYGROUND_URL && !process.env.JOOMENGINE_PROFILE_DIR) {
      flags.push('--proxy-server=' + await projectProxy(url), '--proxy-bypass-list=<-loopback>');
    } else {
      flags.push('--proxy-server=' + url.origin);
      const bypass = process.env.no_proxy || process.env.NO_PROXY;
      if (bypass) flags.push('--proxy-bypass-list=' + bypass.replaceAll(',', ';'));
    }
  }
  if (pem) {
    for (const suffix of ['.pki/nssdb', '.local/share/pki/nssdb']) {
      const db = join(dir, suffix);
      await mkdir(db, { recursive: true, mode: 0o700 });
      try {
        await run('certutil', ['-N', '-d', 'sql:' + db, '--empty-password']);
        await run('certutil', ['-A', '-d', 'sql:' + db, '-n', 'Host network CA', '-t', 'C,,', '-i', pem]);
      } catch {
        throw new Error('Cannot load the host CA for Chromium. Provide certutil or a configured JOOMENGINE_CHROMIUM_PATH.');
      }
    }
  }
  if (!pem && !flags.length) return binary;
  const quote = s => "'" + s.replaceAll("'", "'\\''") + "'";
  const launcher = join(dir, 'launch');
  const command = [binary, ...flags].map(quote).join(' ');
  await writeFile(launcher, '#!/bin/sh\nexport HOME=' + quote(dir) + '\nunset XDG_CONFIG_HOME XDG_DATA_HOME\nexec ' + command + ' "$@"\n',
    { flag: 'wx', mode: 0o700 });
  return launcher;
}

async function browserPath(require) {
  const { chromium } = require('playwright');
  const headless = process.env.JOOMENGINE_HEADED !== '1';
  const linux = process.platform === 'linux';
  // A probe launches an empty browser. No other host credentials are needed.
  const env = Object.fromEntries(['HOME', 'PATH', 'TMPDIR', 'TMP', 'TEMP', 'USERPROFILE', 'SystemRoot',
    'LOCALAPPDATA', 'APPDATA', 'DISPLAY', 'WAYLAND_DISPLAY', 'XDG_RUNTIME_DIR', 'LD_LIBRARY_PATH']
    .filter(key => process.env[key] !== undefined).map(key => [key, process.env[key]]));
  const works = async executablePath => {
    try {
      const browser = await chromium.launch({ headless, executablePath, env, timeout: 15_000 });
      await browser.close();
      return true;
    } catch { return false; }
  };
  const chosen = process.env.JOOMENGINE_CHROMIUM_PATH;
  if (chosen) {
    if (isAbsolute(chosen) && await works(chosen)) return chosen;
    throw new Error('JOOMENGINE_CHROMIUM_PATH must point to a working Chromium executable.');
  }
  // Headless Playwright may already have only its matching shell installed.
  const wrapper = linux && (process.env.NODE_EXTRA_CA_CERTS || process.env.https_proxy || process.env.HTTPS_PROXY);
  if (!wrapper && await works(undefined)) return;
  const dir = await temporary();
  let binary;
  for (const candidate of [chromium.executablePath(), '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome']) {
    if (await works(candidate)) { binary = candidate; break; }
  }
  if (!binary) {
    // Resolve the CLI from the selected MCP installation, never from a global npx package.
    const cli = join(dirname(require.resolve('playwright/package.json')), 'cli.js');
    const env = { ...process.env, PLAYWRIGHT_BROWSERS_PATH: join(dir, 'browsers') };
    try {
      await run(process.execPath, [cli, 'install', '--no-shell', 'chromium'], { env, timeout: 240_000 });
      const { stdout } = await run(process.execPath, ['-e',
        'process.stdout.write(require(process.argv[1]).chromium.executablePath())', require.resolve('playwright')], { env });
      if (await works(stdout)) binary = stdout;
    } catch { /* A headless Linux worker may have npm access only. */ }
  }
  let shell = false;
  if (!binary && linux && process.arch === 'x64' && headless) {
    const fallback = join(dir, 'fallback');
    await mkdir(fallback, { mode: 0o700 });
    await install(fallback, '@sparticuz/chromium@158.0.1');
    binary = join(dir, 'chromium');
    await pipeline(createReadStream(join(fallback, 'node_modules/@sparticuz/chromium/bin/chromium.br')),
      createBrotliDecompress(), createWriteStream(binary, { flags: 'wx', mode: 0o700 }));
    shell = true;
  }
  if (binary) {
    const command = linux ? await linuxLauncher(dir, binary, shell) : binary;
    if (command === binary || await works(command)) return command;
  }
  throw new Error('Chromium could not launch. Provide a compatible JOOMENGINE_CHROMIUM_PATH or attach to an existing browser.');
}

export async function prepareHost({ prefix, browser = false } = {}) {
  const [major, minor] = process.versions.node.split('.').map(Number);
  if (major < 22 || (major === 22 && minor < 16)) throw new Error('Use Node.js 22.16 or later.');
  const existing = prefix !== undefined;
  if (!existing) {
    prefix = await temporary();
    await install(prefix, '@joomengine/mcp@' + release);
  }
  if (!isAbsolute(prefix)) throw new Error('Expected an absolute npm prefix.');
  const manifest = join(prefix, 'node_modules/@joomengine/mcp/package.json');
  const pkg = JSON.parse(await readFile(manifest, 'utf8'));
  const supported = existing ? ['0.2.0', '0.2.1', release] : [release];
  if (pkg.name !== '@joomengine/mcp' || !supported.includes(pkg.version) ||
      pkg.bin?.['joomengine-playground-mcp'] !== './dist/cli.js') {
    throw new Error('Unsupported @joomengine/mcp package or CLI.');
  }
  const artifacts = process.env.JOOMENGINE_ARTIFACT_DIR || join(existing ? await temporary() : prefix, 'artifacts');
  if (!isAbsolute(artifacts)) throw new Error('Expected an absolute JOOMENGINE_ARTIFACT_DIR.');
  await mkdir(artifacts, { recursive: true, mode: 0o700 });
  const stat = await lstat(artifacts);
  if (!stat.isDirectory() || (!windows && (stat.uid !== process.getuid() || (stat.mode & 0o077)))) {
    throw new Error('Use a private, owner-only artifact directory.');
  }
  const env = { JOOMENGINE_ARTIFACT_DIR: artifacts };
  if (browser && !process.env.JOOMENGINE_BROWSER_ENDPOINT) {
    const executable = await browserPath(createRequire(manifest));
    if (executable) env.JOOMENGINE_CHROMIUM_PATH = executable;
  }
  return { prefix, env };
}
