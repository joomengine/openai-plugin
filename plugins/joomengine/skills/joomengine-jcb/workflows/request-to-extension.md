# Turn a request into a maintained Joomla extension

**Scope: project workflow policy.** Use this route when a user describes an application rather than naming a JCB model. Keep Joomla Component Builder at the centre: the maintained deliverable is its authoring graph and supporting source, from which JCB generates the extension. Choose the environment and delivery format to fit the task. This workflow covers requirements, reuse, customization, compilation, installed behaviour and handover.

Follow the [JCB-native authoring boundary](../standards/authored-code.md#keep-implementation-inside-jcb). Prefer reproducible native records, Powers and supported extensions/assets over independently maintained application code or override packages; obtain explicit authorization only for an actual departure, not ordinary native design decisions.

The required outcome is a complete, stable, runnable extension ready for deployment on the agreed target. Follow the [completion contract](delivery.md#completion-contract) through the final deliverables. Apply the [version policy](../standards/version-policy.md) to new builds. Keep an existing project on its supplied versions unless the user requests an upgrade.

## Contents

- [Establish the requested outcome](#establish-the-requested-outcome)
- [Choose an execution route](#choose-an-execution-route)
- [Discover reusable building blocks](#discover-reusable-building-blocks)
- [Design records and executable behaviour together](#design-records-and-executable-behaviour-together)
- [Author and validate a complete slice](#author-and-validate-a-complete-slice)
- [Deliver maintainable work](#deliver-maintainable-work)
- [Recover without losing the source](#recover-without-losing-the-source)

## Establish the requested outcome

1. Extract the actors, operations, data relationships, public pages, permissions, integrations and intended output from the user's request. Distinguish a Joomla component, module or plugin from the Packages repository that contains its editable blueprint.
2. Start with the brief, any supplied documentation and the existing project. Identify the requested scope and outputs. Resolve routine choices from the supplied material.
3. Continue independent authorized work while awaiting missing integration details. A missing provider credential need not block modelling products and variants. Do not invent a live integration, production credentials or business rules and label them complete.
4. Agree observable acceptance cases appropriate to the request. For a catalogue, these may be administrator CRUD, public filtering and permissions. A stock-selling application additionally needs validated checkout amounts, stock ownership and concurrency, payment confirmation and failure recovery.

Record a compact task brief: requested behaviour, targets, existing inputs, essential unresolved decisions, selected authoring route, acceptance cases and requested deliverables. Keep it with the project source; it is not an alternative blueprint format.

## Choose an execution route

Follow [workspace selection](mcp.md#choose-the-current-implementation) for an existing Joomla site, Docker or Desktop. Discover the available actions and use the selected site’s Administrator for gaps. For Playground, follow the [workspace guide](../../joomengine-workspace/SKILL.md#start-once) and the [browser procedure](../testing/playground/README.md#operate-the-browser). A fresh project uses [JCB + MCP](https://playground.joomengine.org/?deploy=jcb-mcp&start=0) with the current Joomla and JCB defaults. Import a supplied JSON deployment, upload a Complete site ZIP or reuse the specified workspace instead when continuing a project. Keep the owning browser open. Preserve destination work and use a separate browser profile for an independent restoration test. Use the site’s available MCP actions and Administrator controls.

A documentation repository describes the task. Build the requested changes in JCB. Preserve the supplied configuration and existing identities. If the user requests [repository operations](../standards/repository-operations.md), use JCB for those operations in the requested order. Otherwise continue with the definitions already present. Direct authoring of a model repository is a separate task.

## Discover reusable building blocks

Start with installed Joomla features, existing project records and the [entity reuse procedure](../standards/entity-reuse.md). Use relevant catalogue references when designing new work. Keep the source order and existing identities. There is no preliminary repository discovery step for a supplied project.

For each requirement, decide whether an existing item can be used unchanged, needs a distinct adaptation, or has no suitable match. Record why a new implementation is necessary. A repository's example is a candidate to inspect, not proof that it already solves the requested application.

Select the smallest complete working feature and its required dependencies. Use the [reference catalogue](../examples/reference-patterns.md) to locate focused Demo patterns and advanced Service Directory compositions. Reuse existing Fields, Admin Views and connected features. For a requested component import select the component root in JCB. It brings in supported linked definitions and assets. Use the target model's acquisition semantics rather than inferring them from toolbar labels; [Package acceptance](../packages/workflows/validate-and-integrate.md) and [Super Power acceptance](../super-powers/workflows/validate-and-integrate.md) explain the relevant checks.

Preserve unchanged shared identities. Create a fresh collision-checked identity for a distinct reusable adaptation and update the affected relationships; preserve unchanged dependencies. An intentional same-identity override is a separate maintenance decision and must declare precedence. Parent-owned records, natural keys and file pointers follow the [Package contract](../packages/specification.md), not a blanket GUID replacement.

## Design records and executable behaviour together

Before choosing screens, apply [component architecture](../packages/workflows/component-architecture.md). Map each entity to its table, attached Admin View, identity, references and real editor or managed writer. Trace each proposed custom action to what it can change. Use the [model router](../packages/models/README.md) and exact [field contract](../packages/model-contracts.json).

Choose component and view code names together. Reserve the standard dashboard's component code name, avoid generated class/path collisions, and keep visible product names separate from those internal identifiers; follow [component naming](../packages/models/component.md#root-identity-and-build-settings).

- Model stored data with concrete Fields, Field Types and Admin Views. Attach records through their actual association settings. Decide whether repeating data is stored in JSON or in related rows according to query, lifecycle and API needs; a visible subform alone does not prove a separate table or endpoint exists.
- Plan [dashboard and menu visibility](../packages/models/component.md#choose-dashboard-shortcuts-by-work-frequency) for each linked Admin View rather than enabling both dashboard shortcuts by default. When public-side authoring is required, use the [native frontend create/edit workflow](../packages/workflows/site-edit-view.md) and test access separately from menu visibility.
- [Break down each administrator task](../packages/workflows/component-architecture.md#compose-the-standard-admin-view-first). Combine the owning Admin View’s features for ordinary maintenance. Identify any remaining presentation, coordination or specialist need before adding a Custom Admin View. Explain the limitation for specialist work and define the permitted changes. Use Site Views for frontend pages. Trace [Dynamic Gets](../packages/workflows/dynamic-get.md), Templates and Layouts through the [concept map](../architecture/concepts.md).
- Let JCB and the selected reusable features perform ordinary persistence and retrieval. Put additional algorithms, business rules and integrations in cohesive PHP classes using [Super Powers](../super-powers/SKILL.md) when needed. Use [Joomla Powers](../joomla-powers/SKILL.md) for additional target-appropriate Joomla class references, retaining aliases JCB already supplies in the actual code slot. Follow the [customization workflow](../super-powers/workflows/customize-extension.md) for exact Power placement, namespace, autoload and service wiring supported by the target compiler; keep authored source readable under the [code standard](../standards/authored-code.md).
- Use [Snippets](../snippets/SKILL.md) when appropriate for reusable view source and inspect their asset/library requirements. Copied snippets do not automatically track catalogue updates.
- Treat generated API configuration as part of application design. Inspect exposed resources, authentication, authorization, accepted fields and relation semantics. Generating CRUD endpoints does not implement stock reconciliation, payment verification or other business rules automatically.

Resolve the following decisions before building the affected slice; load only the applicable guide:

| Decision | Default and operational route |
| --- | --- |
| Component-owned records and links | Require an immutable, unique, non-null row GUID alongside each Joomla numeric primary key. Store the target row GUID for each relationship. Check [application identities](../packages/workflows/application-identities.md) before reusing an example. |
| Repeated child records | Give every independently persisted child table its own real Admin View and component association. Wire the parent's expert Field to its child table through [normalized subforms](../packages/workflows/normalized-subforms.md); XML alone creates no persistence. |
| Related record picker and linked New | Match stored key, title lookup, edit controller, defaults and permissions using [modal relationships](../packages/workflows/modal-relationships.md). |
| Managed categories and vocabularies | Create or reuse the managed entity and its selector; allow independent CRUD and store the relationship key instead of substituting unconstrained text. |
| File uploads and product/entity images | Reuse the complete [Files/File Types, uploader, cropping and display feature](../packages/workflows/media-files.md), adapting its configuration and consumers. |
| Page data and presentation | Use [Dynamic Get](../packages/workflows/dynamic-get.md) for the result graph and [Templates/Layouts](../packages/models/presentation-and-queries.md) for its presentation. |
| Site theme, menu and module positions | [Choose a Joomla site shell](joomla-site-shell.md) before building the frontend. Use the existing template, a Cassiopeia child, or a separately installable Joomla template. Keep JCB rendering in the component slot. |
| Acquire definitions or import business data | Select the operation in the [import router](../packages/workflows/imports.md). Immediate import and staged queue processing are different application designs. |
| Migrate genuinely pre-existing forms/schema (record their provenance; do not generate scaffolds for this purpose) | Use [Extrusion](../packages/workflows/extrusion.md), then inspect the persisted graph and emitted schema for lossy conversions. |
| Generate API resources | Choose the actual component-view API mode and test routes/ACL through [API selection](../packages/models/api-selection.md). |
| Maintain compiler corrections | Keep them in the supported [compiler-plugin workflow](../packages/workflows/compiler-plugins.md), with build activation and retained source assets. |
| Change an existing ID-based application | Use the [GUID migration workflow](../packages/workflows/guid-migration.md); preserving data is a separate task from choosing new-project defaults. |

Use placeholders for the contexts JCB supports. Preserve their exact syntax and scope; do not replace portable component/view identifiers with one project's compiled names. External API behaviour must be established from the actual provider's documentation and tested in an appropriate non-production environment.

## Author and validate a complete slice

1. Check the [ownership plan](../packages/workflows/component-architecture.md#plan-the-data-first). Build a minimal useful slice containing storage, its administrator operation, any required custom behaviour and an observable consumer. Start from the selected reusable feature. Complete only the requested slices and test how the affected components work together.
2. Run the relevant [static validators](../tools/README.md). Inspect all unresolved references and intentional shadows. A static pass proves only the stated profile.
3. Save and reopen the changed JCB records and their associated children. For requested repository actions, check the actual result and affected definitions.
4. Compile the actual extension with the target JCB compiler. Inspect generated PHP, namespaces, class placement/autoloading, XML, SQL, routes, assets and API output relevant to the slice. Retain the generated package and identify its source revision. If a build-only plugin is required, bootstrap, install, enable and select it before the final component build; compile again to check that required update SQL and assets survive repeated compilation.
5. Install in a compatible disposable Joomla environment and execute the acceptance cases. Include permission denial, malformed input, failure/retry behaviour and persisted data when those change correctness. Use the [Playground procedure](../testing/playground/README.md) for available editor/debugging tools.
6. If code placement or origin is unclear, use the [GUI comment probe and compiler tracing toggles](../packages/workflows/debug.md#trace-a-gui-code-field). [Fix the owning source](../standards/authored-code.md#fix-defects-at-their-source), including the Joomla template or site settings when they own the fault. Remove temporary probes, return tracing to the intended effective setting, regenerate and repeat the affected cases.

Include [architecture evidence](../packages/workflows/component-architecture.md#demonstrate-compliance) for the affected component. Report source validation, acquisition, persisted-record inspection, compilation, installation and runtime results separately. Add provider sandbox and native-server results where relevant. An unsupported target or unavailable connection is a named blocker; it is not a passed stage and does not justify silently changing the requested platform.

## Deliver maintainable work

Follow [delivery and portability](delivery.md) and deliver what the user requested, identifying the distinct artifacts:

- **Installable extension:** the JCB-generated component/module/plugin package and the target versions and checks actually exercised.
- **Editable blueprint:** the complete affected Packages graph, indexes and assets, plus references to supporting Power/Field Type/Snippet repositories. Export supporting models through their own source contracts; do not assume component Push publishes every external catalogue.
- **Complete development site:** the supported Playground archive including its database and files, with a successful restore check when claiming portability.

Use the user’s requested handoff. [Source Push](../packages/workflows/author-in-playground.md) is optional and independent of installing or downloading a package.

Do not equate a Git-host source ZIP with a complete Playground export. When an authorized repository is the archive's delivery channel, preserve the supported archive's bytes and verify retrieval/restoration. Check the destination's visibility and the site's contents before publishing a database or credentials. Describe untested stages honestly at handover.

## Recover without losing the source

If a requested JCB operation fails, preserve the result and identify the affected items. Avoid repeating successful writes. For compiler or runtime failures, trace the generated location back to its JCB record or Power and correct the maintained source.

Save/export useful work before a destructive site reset. Report a blocked operation with the smallest missing input or reproducible failure. Continue independent work that remains authorized. Completion requires the agreed deliverables and evidence; neither the amount of documentation nor an unrelated successful demo certifies the requested application.

Report gaps in the conversation. Use the [feedback procedure](../testing/reporting-issues.md) only for a requested external report.
