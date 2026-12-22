<p align="center">
  <img src="plugins/joomengine/assets/logo.png" width="92" alt="JoomEngine rocket">
</p>

<h1 align="center">JoomEngine for ChatGPT and Codex</h1>

<p align="center">
  Build a Joomla component in your browser, test it and take the editable project with you.
</p>

<p align="center">
  <a href="https://github.com/joomengine/openai-plugin/releases/download/0.4.2/JoomEngine-0.4.2.zip"><strong>Download the plugin · 0.4.2</strong></a>
  &nbsp; · &nbsp;
  <a href="https://playground.joomengine.org/?deploy=jcb-mcp&amp;start=0">Open Playground</a>
  &nbsp; · &nbsp;
  <a href="#install-with-codex">Codex</a>
  &nbsp; · &nbsp;
  <a href="#connect-a-chatgpt-workspace-to-github">Workspace sync</a>
</p>

Describe the application you need or bring a saved [JoomEngine Playground](https://playground.joomengine.org/) project. JoomEngine guides the agent through Joomla Component Builder (JCB), from native admin views and fields to an installed, tested extension. A fresh project starts with **JCB + MCP** in Playground. You can keep developing the result or ask for a Joomla installer.

## Start in ChatGPT

1. [Download JoomEngine-0.4.2.zip](https://github.com/joomengine/openai-plugin/releases/download/0.4.2/JoomEngine-0.4.2.zip) and leave it zipped. Use this release asset. The green **Code** button downloads the whole repository.
2. On [ChatGPT web](https://chatgpt.com/plugins), open **Plugins → Add ZIP file**, select the ZIP and review the import. If your account lacks that option, check the [workspace setup](#connect-a-chatgpt-workspace-to-github) or use [Codex](#install-with-codex).
3. Select **JoomEngine** in a new chat. If ChatGPT shows **Desktop only**, use the desktop app. Start with a capability check.

> @JoomEngine Which workspace and tools can you use here? Check whether you can run Playground and return an editable ZIP. Leave my sites unchanged.

A personal import creates an independent copy. Use **Upload new version** where available to update it. A repository link by itself does not install a plugin in a personal chat. [OpenAI’s installation guide](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt) explains access and desktop requirements.

### Prefer to start with a link?

If your chat can read GitHub, paste this request to get help with setup before installing anything.

> Read https://github.com/joomengine/openai-plugin/blob/0.4.2/README.md and help me set up JoomEngine 0.4.2. Use the installation route available in this environment. If a ZIP import needs my input, give me the direct plugin download link. Check which tools are available before starting a project.

## Try a first build

> @JoomEngine Build a Joomla 6 component called Workshop Notes in Playground. Give it a Notes admin view with a required Title field and a Date field. Compile and install it, save a sample note, then check the note after reopening. Return the editable Playground ZIP and the Joomla installer.

The two files have different jobs.

- **Complete site ZIP** is the editable project. Open [an idle Playground](https://playground.joomengine.org/?start=0), select **Upload**, choose the ZIP once and wait for restoration. Open **Admin → Component Builder** to continue. Keep the original file and the supplied SHA-256. This archive may contain private records or credentials.
- **Joomla installer** is the compiled extension. On the target Joomla site, open **System → Install → Extensions** and upload the component installer. Test on a development site first.

To continue in a later chat, attach the private site ZIP in a trusted environment and ask for the next change.

> @JoomEngine Reopen the attached Complete site ZIP. Add a Category field to Notes, keep my existing notes and confirm that I can edit one. Return a new editable ZIP with reopening instructions.

A deployment JSON recreates the setup. Use the Complete site ZIP to preserve your edits and data.

## Connect a ChatGPT workspace to GitHub

For a team, a workspace administrator can import this repository once and let ChatGPT check for updates daily.

1. Open [Admin Console](https://admin.openai.com/), choose the workspace and go to **Plugins → Add → Import marketplace**.
2. Enter **Source** `https://github.com/joomengine/openai-plugin`. Leave **Path** empty. The [marketplace catalog](.agents/plugins/marketplace.json) is at the repository root.
3. Leave **Branch, tag, or commit** empty to track `main`, or enter `0.4.2` to stay on this release.
4. Authorize GitHub when prompted. Review the import results and set who can install JoomEngine. Members can then select the plugin in their directory.

Use **Plugins → Marketplaces → JoomEngine → Sync now** for an immediate refresh. [OpenAI’s GitHub sync guide](https://help.openai.com/en/articles/20001504-importing-and-syncing-plugin-marketplaces-from-github) covers permissions and updates.

## Install with Codex

With a current Codex CLI, run these commands from any directory.

```sh
codex plugin marketplace add joomengine/openai-plugin --ref 0.4.2
codex plugin add joomengine@joomengine
codex plugin list --marketplace joomengine
```

Look for **joomengine@joomengine** version **0.4.2** marked installed and enabled. Start a new session and try the Workshop Notes prompt. To follow development instead, omit `--ref 0.4.2` when first registering the marketplace. See [OpenAI’s plugin documentation](https://developers.openai.com/plugins/build/plugins).

## How the agent works

The [public MCP guide](https://github.com/joomengine/mcp) at `https://mcp.joomengine.org/mcp` provides five read-only tools for workspace selection, deployment information and technical documentation. It needs no login. Keep briefs, site URLs, credentials and archives out of public guide requests.

Project work happens in a browser or on an authorised host. The [session helper](plugins/joomengine/skills/joomengine-workspace/session.md) can prepare the local client and Chromium on a host with Node.js 22.16+, npm and permission to run a browser. If your chat can only read the guide, it can still explain the steps and help you choose a suitable environment.

- **Existing Joomla site** — [Connect an authorised site](plugins/joomengine/skills/joomengine-jcb/workflows/mcp.md#set-up-the-joomla-side) and check JCB availability. Enter tokens in your client’s secure settings.
- **Docker** — For a fresh local site without a browser, use [Docker Compose](https://github.com/joomengine/docker/blob/master/docker/docker-compose.yml) with `JOOMENGINE_IMAGE=octoleo/joomengine:latest-mcp`.
- **Desktop** — [Download JoomEngine Desktop](https://github.com/joomengine/joomengine/releases) to run Playground locally and open a saved site.

## Maintain the plugin

[Plugin source](plugins/joomengine/) · [JCB reference](plugins/joomengine/skills/joomengine-jcb/) · [Workspace instructions](plugins/joomengine/skills/joomengine-workspace/SKILL.md) · [Report a problem](https://github.com/joomengine/openai-plugin/issues)

Keep the portable and Codex compatibility manifests at the same version. From a checkout, run `bash scripts/package.sh` to package the committed plugin into `dist/` with a SHA-256 checksum. The script uses Bash, Git 2.38+, jq, Node.js, unzip and sha256sum. Only the portable plugin files go into the ChatGPT ZIP.

The [release workflow](.github/workflows/release.yml) validates pushes to main and pull requests. To publish a new GitHub release, update the versions and README links, then run the workflow on main. A push to main with the exact commit message `Release JoomEngine X.Y.Z` matching the manifest version also publishes that version. Existing releases are preserved.

The repository uses [Apache 2.0](LICENSE). The bundled [skills snapshot](plugins/joomengine/skills/joomengine-jcb/LICENSE), [JCB reference material](plugins/joomengine/skills/joomengine-jcb/packages/reference/LICENSE.txt), third-party examples and [artwork](plugins/joomengine/assets/NOTICE.txt) retain their own licenses and notices.
