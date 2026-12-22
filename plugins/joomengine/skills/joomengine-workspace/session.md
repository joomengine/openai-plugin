# Automated Playground session

Use this client for an actual authorised build or test on the agent's host. Use the existing owner for a running project. The public guide cannot operate a browser or accept site files. If a supported local MCP already controls this workspace, use its tools directly.

## Prepare the host

Use Node.js 22.16+ and npm. Run the [session helper](scripts/session.mjs) and its [bootstrap module](scripts/bootstrap.mjs) from the same directory. On a host where the skill files are available only as resources, read both files and write their exact contents side by side in a private task directory before running the helper. No manual user installation is required on a host that can install and run the packages.

From the workspace skill directory start one interactive process and keep stdin open for the entire task.

```bash
node scripts/session.mjs --browser
```

The helper installs `@joomengine/mcp@0.3.0` into a private temporary prefix. It reuses a working Chromium executable or installs a compatible Playwright browser. A headless Linux x64 host with npm access can use the pinned Chromium fallback. Use the host's configured proxy when required. On Node versions that support it, add `--use-env-proxy` before the script name for direct public guide calls through a managed proxy. Keep normal TLS verification enabled.

For a disposable Linux browser using an HTTP proxy on 127.0.0.1 and a host CA, the helper limits browser traffic to HTTPS on `playground.joomengine.org`, `network.joomengine.org`, `api.joomlacomponentbuilder.com` and `codefloe.com`. This allows JCB to resolve Joomla Powers during compilation. If the project requires additional authorised sources, include their exact hostnames in `JOOMENGINE_PROJECT_HOSTS`, separated by commas, before starting. The upstream network policy still applies. A connected browser, explicit browser executable, custom Playground or existing profile keeps its own settings. Check compiler results for unresolved references even if a ZIP was generated.

- For an existing installation, append `--prefix` and the absolute npm prefix containing the package. The helper accepts 0.2.0, 0.2.1 and 0.3.0. Older versions may have fewer routes.
- For tool discovery or an existing connection omit `--browser`. The helper will skip browser installation. For a running browser or Desktop follow [attachment](../joomengine-jcb/testing/playground/agent-connections.md). Call `workspace_list`, select the desired tab, then `workspace_attach` and `workspace_info`. Do not call `open` on an attached site.
- The first JSON line reports the installed version, number of tools, prefix and private artifact directory. Keep these local. Set `JOOMENGINE_ARTIFACT_DIR` to an existing absolute owner-only directory to reuse it in a later session. Keep wanted files before the host discards its temporary directory.
- For a supplied file, place a copy in the private artifact directory. Retain the original. Never pass files, URLs, tokens, repository settings or a project brief to the public guide.

## Discover and execute

Send one JSON object per line, wait for each response and branch on the result. An `ok: false` reply needs diagnosis before any dependent action. These examples are alternatives, not a batch. For a setup question use only the relevant read operations.

```jsonl
{"op":"guide","source":"fresh"}
{"op":"list","match":"workspace_","details":true}
{"op":"run","name":"skills_status"}
{"op":"run","name":"skills_capabilities"}
```

Use `guide` only when the public route is needed and the host has no direct guide tool. It accepts only the public options `source`, `environment` and `browserAvailable`. When offline use `run` with `workspace_guide`. The local `skills_read` accepts a URI and returns the full resource. The remote version may return a `nextOffset`. Use the current canonical technical guides, with the user's project scope and the plugin's [workspace instructions](SKILL.md).

Choose **one** start. The first line starts the built-in JCB + MCP deployment. The second restores an existing Complete site ZIP in an idle, isolated Playground and checks the receipt. The third imports a JSON recipe. Supply the actual local filename for either file route.

```jsonl
{"op":"open"}
{"op":"open","filename":"Notebook-Playground.zip"}
{"op":"open","filename":"deployment.json"}
```

Verify the project and installed versions. Inspect the actual tool schemas before using them. Use the [JCB workflow](../joomengine-jcb/SKILL.md) to create and validate native records, compile, install and exercise the result. The example reads the available JCB operations.

```jsonl
{"op":"run","name":"workspace_info"}
{"op":"list","match":"jcb_","details":true}
{"op":"run","name":"jcb_list_components"}
```

Use `run` with a discovered name and its `arguments` object. It starts supported long operations once, polls the server and returns the decoded result. Existing integrations can use `call` for the raw MCP response. If a reply is lost, inspect the job list on the same process. After 20 minutes of polling, or on a polling interruption, the helper reports the job ID. Send `op` set to `wait` with that `id` on the same process. This recovers the individual tool result. Check which steps remain for an interrupted import or export. Never resubmit a mutation just because the host stopped waiting.

```jsonl
{"op":"run","name":"operation_status"}
```

## Export and verify

For a Playground build with no other requested deliverable, save edits, choose an unused filename and keep the verified receipt. The helper exports the complete bundle, saves it without overwriting existing files and checks byte count and SHA-256.

```jsonl
{"op":"export","filename":"Notebook-Updated.zip"}
```

For an installer, use `file_export` on the real compiler path and `artifact_save` with the returned ID. Follow [delivery and recovery](../joomengine-jcb/workflows/delivery.md#preserve-and-restore-a-complete-playground-site). Keep the original until the archive is secure. Verify the exact exported ZIP in a separate clean session using `open` with its filename, confirm the project's records and exercise the changed behaviour. Distinguish the checksum result from the restoration test. Deliver privately with instructions for [Upload](https://playground.joomengine.org/?start=0) and the correct starting view.

When the requested work and file retention are complete, release an owned workspace or detach from the owner's tab. Then end the helper.

```jsonl
{"op":"run","name":"workspace_close"}
{"op":"close"}
```
