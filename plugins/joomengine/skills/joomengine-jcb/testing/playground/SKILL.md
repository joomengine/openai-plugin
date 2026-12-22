---
name: playground
description: "Build and deliver complete Joomla extensions with Joomla Component Builder in browser-hosted Joomla, PHP and MariaDB. Use for application authoring, repository setup, Init/Pull/Reset, package Push/export, compilation, installation, runtime validation, PHP debugging and portable site delivery through JoomEngine Playground."
---

# Build and deliver with JCB in Playground

Start with the [browser operating procedure](README.md#operate-the-browser): one controller, one mutation at a time, inspect outcomes before replay, and retain downloads. Read the [canonical Playground agent guide](README.md) and use the [version policy](../../standards/version-policy.md) for fresh work. Preserve the supplied site or deployment otherwise. Complete the requested extension through maintained source, compilation, installation, working features and final delivery. Record installed versions and the results of requested actions. Respect the user's environment choice; otherwise use the available browser without a routine approval pause.

| Changed artifact | Required model procedure |
| --- | --- |
| Super Power | [Import, generated class and real caller](../../super-powers/workflows/validate-and-integrate.md) |
| Field Type | [Concrete Fields, generated forms and persisted values](../../field-types/workflows/validate-and-integrate.md) |
| Snippet | [Copied view, assets and rendered behaviour](../../snippets/workflows/integrate.md) |
| Package blueprint | [Graph acquisition, component/module/plugin build and runtime](../../packages/workflows/validate-and-integrate.md) |
| Author a package in the GUI and publish its source | [Author and export](../../packages/workflows/author-in-playground.md) |
| Connect through the user's native Joomla/JCB MCP | [MCP workflow](../../workflows/mcp.md) |
| Return compiled ZIPs, source or a complete site | [Delivery and restore](../../workflows/delivery.md) |

Run [JCB repository actions](../../standards/repository-operations.md) only if requested. Use the supplied settings unchanged. Check the results in JCB. A component can be edited and returned without any repository action.

For a cloud, client-browser or native Desktop workspace, use the [published Playground MCP and workspace selection procedure](agent-connections.md).

For a new application request, follow the [request-to-extension route](../../workflows/request-to-extension.md): continue an existing project or launch the built-in **JCB + MCP** deployment for new work. No local/server JCB deployment is needed for this browser route. Apply the [component architecture policy](../../packages/workflows/component-architecture.md). Require GUID links and a standard Admin View per application table. Exercise the real regular editor and check any Custom Admin View writes. Return the requested artifacts, and verify independent Upload before claiming the site was restored.

Use Code to inspect actual generated/installed files and diagnose requests; use DB to inspect the same site's saved data. Return durable fixes to maintained source, reacquire/recompile/reinstall and retest. Database-held JCB definitions are not updated by editing generated PHP. Optional in-Playground AI and MCP have separate capabilities; consult the [source and capability ledger](sources.md) and [MCP gate](../../workflows/mcp.md#use-mcp-with-playground) rather than assuming external-agent access or browser MCP content-writing support.

Report what changed, the checks performed, the requested outputs and any limitations in the conversation. Use [external feedback](../reporting-issues.md) only if explicitly requested.

For storage or persistence failures, preserve the live owner and follow [complete-site recovery](storage-recovery.md) before replacing or clearing any state. Distinguish deployed lifecycle behavior from merged source using the [source ledger](sources.md#workspace-lifecycle-refresh-2026-11-14).
