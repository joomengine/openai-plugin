# JoomEngine for ChatGPT

Describe a Joomla application, point the agent to project documentation or supply your current Playground. Specify the part to build and what you want back. The public [MCP guide](https://mcp.joomengine.org/mcp) supplies public instructions, recipes and schema information. A browser or connected local client performs the work in Joomla Component Builder (JCB). Keep project files and site credentials private.

- **New project** — Start with Playground's built-in [JCB + MCP](https://playground.joomengine.org/?deploy=jcb-mcp&start=0) deployment.
- **Existing project** — Import your deployment JSON, upload your Complete site ZIP or continue in the specified workspace. Existing records and settings remain the starting point.
- **Other workspaces** — Connect an [existing Joomla site](skills/joomengine-jcb/workflows/mcp.md#set-up-the-joomla-side), start a fresh JCB site in Docker without a browser, or use JoomEngine Desktop to open Playground locally.
- **Repository work** — Name the JCB area, operation and items. For Init or Pull, name the configured source. A project can be edited and returned without any of these operations. Push uses the write branches already configured in JCB.
- **Delivery** — Playground builds return an editable Complete site ZIP with reopening instructions by default. Ask for an installer, JCB Push or a combination as needed.

For example, “Extend the quoting component in this Playground with the second slice of the design document. Test the changes and return the editable Playground ZIP.” Or, “Initialize the two named components from our Packages repository and the listed Powers from our Powers repository. Build the next slice and push the changed components and Powers after testing.”

## Build, test and reopen a component

> Build MCP Notebook for Joomla 6. Give the Notes admin view a required Title field of up to 120 characters. Save a note called “Workshop follow-up”, verify it after reopening, and return the editable site and the Joomla installer.

1. Start the [JCB + MCP deployment](https://playground.joomengine.org/?deploy=jcb-mcp&start=0) in a fresh Playground. If you provided a Complete site ZIP instead, open a clean, idle [Playground](https://playground.joomengine.org/) and use **Upload**. Keep the original file. Importing a deployment recipe recreates setup and can leave out your edits.
2. In JCB, create or locate the component, the native Admin View and the text field. Link the field to the view and the view to the component. Reuse the existing record identifiers when extending a project.
3. Compile for Joomla 6 and install the generated component in the test site. Open Notes, check the required field, save the example, edit it and confirm the change in the list and form.
4. Export **Complete site** and record its SHA-256. Upload a copy in a separate clean Playground, open **Admin** and confirm that both the saved note and the editable JCB records survived. Report any step that could not be checked.
5. Keep the site ZIP private. It can contain database records, configuration and credentials. Open it with Playground to continue work. Use the separate component installer in Joomla's extension installer when you only want the compiled application.

For an existing site, configure the authorised client in the host’s secure connection settings. Keep tokens, site data and archives out of public guide requests. Use generic search terms. The five MCP tools supply instructions, deployment choices and schema information. They cannot log into the site or run builds. Without a browser, use [Docker Compose](https://github.com/joomengine/docker/blob/master/docker/docker-compose.yml) with `JOOMENGINE_IMAGE=octoleo/joomengine:latest-mcp` for a fresh site, or open the saved project in [JoomEngine Desktop](https://github.com/joomengine/joomengine/releases).

## Documentation and credits

The [workspace guide](skills/joomengine-workspace/SKILL.md) covers starting and continuing a project. The [JCB guide](skills/joomengine-jcb/SKILL.md) includes the model references, architecture guidance and validation tools. It incorporates [JoomEngine Skills](https://github.com/joomengine/skills/tree/3f70bee50afd654c35762754b0936fabe72b7c29) with plugin-specific workflow instructions and [updated connection and delivery guidance](https://github.com/joomengine/skills/tree/561d024982f1e8caafcd6bb0d058c2b4546165d7). The [session helper](skills/joomengine-workspace/session.md) prepares a pinned local client for Node-capable environments, runs Playground operations and checks the exported files. The public guide follows the canonical documentation. The package keeps an offline copy and project-specific instructions. It does not install software on a remote customer site.

The complete bundled skills snapshot keeps its [upstream license](skills/joomengine-jcb/LICENSE) and included notices. The [listing logo](assets/logo.png) and [chat icon](assets/icon.png) use the supplied “Pearl White Rocket with Golden Flame” artwork. The package also includes JoomEngine Playground’s [official pearl rocket](https://github.com/joomengine/playground/blob/b8ca096071b8826e2d6bda68f5d2bf1f3ac014c5/src/brand/ROCKET-USAGE.md). Its [notice](assets/NOTICE.txt) and [license](assets/LICENSE.txt) accompany the artwork.
