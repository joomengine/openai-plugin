---
name: joomengine-workspace
description: "Build, test or extend Joomla components with JCB. Automate Playground from a brief, documentation, a complete site ZIP, a deployment JSON or a running project. Return the editable site by default. Guide an existing Joomla connection, Docker or Desktop and respect requested operations and outputs."
---

# Choose and operate a JoomEngine workspace

Read the request and project documentation for the starting point, changes, slices, tests and handoff. Follow the [JCB guide](../joomengine-jcb/SKILL.md), its [operating instructions](../joomengine-jcb/AGENTS.md) and the [connection guide](../joomengine-jcb/workflows/mcp.md) before starting. For Playground read the [browser procedure](../joomengine-jcb/testing/playground/README.md#operate-the-browser). Use the relevant model guides as you reach each part of the task. A documentation repository can simply be a specification.

## Act on the request

For a build, test or edit, carry out the work on the selected host and deliver the result. A setup question or capability check alone calls for guidance or discovery without creating a site. Use a working authorised connection first for the selected project. For new work use one Playground with **JCB + MCP**.

On a host with Node.js and a working directory, use [the automated session](session.md) when no suitable live browser connection exists. Start the helper with `--browser` for a fresh build or file restore. It prepares the local MCP client, a private artifact directory and Chromium. Keep its input open. Use `open` once, use `run` to drive the discovered tools, then `export` for the private site handoff. Verify the saved file by restoring in a clean workspace. Use the supplied ZIP itself to resume work. If the browser is already connected, reuse it. Where a client cannot run, use the agent’s own browser controls before moving to a different host.

Use the live Skills references for technical instructions. The user determines project, delivery and repository scope. A fresh documentation revision is no reason to initiate an unrequested import, publication or issue report. If the public tools are absent in this chat, the session helper's `guide` action can call the same public route. Use the local `workspace_guide` and bundled references if offline.

## Choose the workspace

Default to [Playground](https://playground.joomengine.org/) for a new project. Resume a supplied project as it stands. Honour the user's explicit choice of site or host. Never substitute a blank installation for a saved project.

Use the connected public guide's `playground_guide` for workspace selection. Send only supported option values. Use `source` of `fresh`, `site`, `deployment` or `existing` for a new build, Complete site ZIP, JSON recipe or running session respectively. For public recipes and configuration fields use `deployment_catalog` and `deployment_schema`. Search [JoomEngine Skills](https://github.com/joomengine/skills) through `skills_search` with public keywords. Read a returned URI with `skills_read`, continuing from `nextOffset` as needed. Start at `joomengine://skills/SKILL.md`. Read the corresponding bundled guides when disconnected or a route is missing.

The guide is read-only. Keep briefs, files, site addresses, credentials and personal data out of it. Use the agent's own browser, trusted local client or separately authorised site connection to do the work. Verify the actual capabilities before promising execution.

- **Existing Joomla site.** Use `environment` of `joomla` when advertised and follow [site setup](../joomengine-jcb/workflows/mcp.md#set-up-the-joomla-side) for native HTTP, Composer or Node. Reuse an existing connection. Have the user enter tokens only in the client's private credential store or local prompt. Never request them in chat. Verify access with a read. [Check and install JCB](../joomengine-jcb/workflows/mcp.md#add-jcb-to-an-existing-joomla-site) when needed and authorised, then refresh definitions and rediscover the tools. An MCP connection alone may lack installation rights.
- **Docker.** For fresh work without a browser use `browserAvailable: false` or select `environment` of `docker` on an authorised host. Follow the [Compose procedure](../joomengine-jcb/workflows/mcp.md#run-locally-with-docker-or-desktop) with `JOOMENGINE_IMAGE=octoleo/joomengine:latest-mcp`. Connect to the new site. Deliver native outputs for Docker or existing Joomla. Only offer a Playground ZIP if actually exported there.
- **Desktop.** For a local Playground select `environment` of `desktop` on the agent's or user's authorised machine. Follow [installation and attachment](../joomengine-jcb/workflows/mcp.md#run-locally-with-docker-or-desktop). Use the same Playground handoff. If no compatible browser is available for a supplied project, keep it intact and help its owner open or attach it.

## Start once

For Playground or Desktop use exactly one of these starting points.

| Starting point | Action |
| --- | --- |
| New project, including a brief or documentation alone | Open [JCB + MCP](https://playground.joomengine.org/?deploy=jcb-mcp&start=0) and click **Launch**. From Playground's top menu, **Deployment → JCB + MCP** selects the same built-in deployment. Use the current stable Joomla and JCB defaults unless the user specified a target. Playground installs them and the site's MCP automatically. |
| Local Playground deployment JSON | Open [Playground](https://playground.joomengine.org/?start=0). Choose **Deployment → Advanced configuration → Import configuration**, select the file, then **Use this deployment**. Keep the supplied configuration intact. |
| Complete site ZIP | In a fresh Playground, expand the header controls and choose **Upload**. Select the ZIP once. Restoration starts automatically. Keep the original archive intact. |
| Existing session | Continue in its owning browser or attach to that same workspace through the user's available MCP connection. Preserve local edits. |

Wait for the running Joomla site and open **Admin**. Work in the same site through the available MCP actions and Joomla Administrator. Use the GUI directly for toolbar operations. The [connection guide](../joomengine-jcb/testing/playground/agent-connections.md) covers existing clients. Use the [automated session](session.md) for browser control on a capable host.

Keep the owner tab and any controlling session alive. Let each operation finish before the next change. If a wait expires, inspect Activity, the current screen or MCP operation status before retrying. Never restart, reload, duplicate or reset a running site to resolve a wait. Follow [recovery](../joomengine-jcb/testing/playground/storage-recovery.md) for a real failure. Keep large archives in files and use the supported transfer controls.

## Do the requested work

A supplied project is ready to use. For an edit or new component in that project, go straight to its JCB records. Preserve previous slices, manual changes and identities. A package or repository link alone calls for **no repository operation**.

Only when requested, perform the specified [JCB operation](../joomengine-jcb/standards/repository-operations.md) at the point the user specifies. If acquisition comes first, do it as soon as Admin is ready.

- In **Joomla Components** or **Powers**, click the requested **Init** or **Pull**, select the named repository and the requested items, and run it. Select component roots so JCB brings in their linked definitions. Handle Powers separately only when requested. Follow the same approach in other named areas. Init adds missing definitions. Pull can replace existing ones. Use the exact action requested and preserve unrelated work.
- **Reset** refreshes the selected JCB records from the configured sources. Never substitute Playground Reset.
- For **Push**, select just the requested local records and use JCB's Push action. For new project Powers to be published, set **Approved** and the intended **Approved Paths** on each Power's Approval tab. JCB handles the configured write branches, including multiple destinations.

Use the supplied repository settings as they stand. A request for a single operation ends with its result unless the user also requested development or another handoff. Skip credential handling, connection probes, destination audits and direct Git work. Do not change branches or ask for confirmation of already requested actions. Read JCB's result. If an operation fails, identify the failed step, preserve progress and continue independent work. Keep private values out of messages and logs.

For development, follow [component architecture](../joomengine-jcb/packages/workflows/component-architecture.md) and [Power design](../joomengine-jcb/super-powers/workflows/design-a-service.md). Prefer standard Admin Views, immutable GUID relationships and focused, reusable PHP services. Apply SOLID principles. Give each component, view and class a clear responsibility, reuse existing services and inject dependencies where needed. Compile, install and test the requested slices together with affected existing features. Correct the JCB source and regenerate.

## Hand back what was requested

Use [delivery](../joomengine-jcb/workflows/delivery.md). Unless the user asks for another result, return a distinctly named, private **Complete site** ZIP for a new or resumed Playground build. Retain the original. Verify the export in an isolated profile and include its SHA-256. Tell the recipient to open [Playground](https://playground.joomengine.org/?start=0) in a clean profile, expand the header, choose **Upload**, select the ZIP once, wait for Joomla and open **Admin → Component Builder**. Name the project and where to resume it. For an installable extension, return the compiler ZIP. For “give me the Playground package back”, use **Download → Complete site** so the user's work remains editable. When publication is the handoff, report the requested JCB Push results. Combine outputs only as requested. Retain and check files before closing a task-owned browser. Report observed results and any gaps in the chat. Open external issues only on explicit request.
