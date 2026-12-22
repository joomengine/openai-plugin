# Author a package in Playground and Push its source

Work in the [current Playground](../../../joomengine-workspace/SKILL.md#start-once) using JCB forms and exposed MCP actions. Start with the actual saved records or create the new component the user requested. Leave existing identities and manual edits intact. New independent records use their own identities.

## Inputs and preparation

Use the requested feature design and target. A package can be edited and returned as a Complete site ZIP with no publication. Use [repository operations](../../standards/repository-operations.md) only when requested.

## 1. Prepare external dependencies and the saved graph

Apply the [component architecture](component-architecture.md) first. For each component-owned table identify its Admin View, row GUID, relationship targets and primary editing path. Repeat steps 3–5 for those views within the same component. A module that uses only component options can follow the module/settings instructions below.

1. Inspect the required Field Types through their own repository target (`3`), starting with the official `joomengine/joomla-fieldtypes` and any project additions. For requested imports, use the [Field Type procedure](../../field-types/workflows/validate-and-integrate.md). Verify actual local GUIDs, properties and defaults. A package's declared `fieldtype` edge does not run the separate Field Type importer automatically.
2. Resolve any Super/Joomla Power references in their own ordered catalogues and target-compatible code. Follow Joomla/core reuse first, then the shared Super Powers foundation, then specialist implementations. Record exact dependencies and selected provenance; do not add unrelated package-local copies. Use [entity reuse](../../standards/entity-reuse.md) to distinguish unchanged reuse from a new project-owned adaptation and update the affected reference graph.
3. Create concrete **Fields** in JCB. Choose each Field Type by GUID, set the actual XML name/type/label/properties and the required validation. Set datatype, length/custom length, default/custom default, nullability, indexes and storage deliberately. Field Type examples/default suggestions are not a substitute for the application's data contract. Save and reopen.
4. Create or reuse the owning **Admin View**. Set its names and target-specific options. Attach the saved Fields with intentional ordering, tab, edit/list/search/filter/title/alias choices. For new entities include a unique, non-null persisted `guid` and indexed GUID links to related application rows. Enable [both GUID hooks](application-identities.md#wire-the-native-guid-hooks) on each editable view for those entities. Save, reopen and verify the Field associations, switches and Custom Code references.
5. Create the **Joomla Component**, set its code name, display/system names, version, author/license details and preferred Joomla target. Add the Admin View through its component association editor, choosing menu/dashboard/ACL/API and order options appropriate to the design. Save and reopen. The component's `component_admin_views` linking record is part of the maintained graph.
6. Keep ordinary administration in the generated list, edit and save workflow. [Combine standard features first](component-architecture.md#compose-the-standard-admin-view-first). For each proposed Custom Admin View, verify its [purpose and every write](../models/presentation-and-queries.md#author-and-prove-the-page), including the remaining capability gap for specialist work. Add the required views, Dynamic Gets, layouts/templates, configuration, router, assets, modules/plugins or update records through their actual editors and associations. Each feature needs a real component link or code reference.
7. Inspect all newly generated identities against the current visible catalogues and the pending graph. Preserve keys for deliberately shared or updated records; record intentional overrides. JCB's save-time local uniqueness check does not establish absence from all remote sources. Natural-key entities and parent-key child records follow their own contracts.

Use the [entity references](../reference/README.md) to interpret controls and serialized values. Reopen each association, including child and internal views without menu entries. Confirm the saved settings against the design before compiling.

For a **Joomla module with component settings**, follow [Extensions](../models/extensions.md) and [Component options](../models/component.md#options-menus-and-dashboards):

1. Create the Module through **Joomla Modules**, with fresh checked GUID, names/version, explicit client (`joomla_module.target=1` site or `2` administrator), and actual entry/template/helper code in the correct slots. Enable only the helper/header/code features required by the requested behaviour. Do not fabricate a full class in a method/body slot.
2. Create/reuse the concrete configuration Fields. Attach module parameters through `joomla_module.fields`: set `module=1` for module configuration, the intended `fields_name`/`fieldset` and nested Field GUIDs/custom values. Other form groups and custom Field/rule paths need their own explicit settings. These parameters do not independently create an application table.
3. Create/reuse the consuming Component. Add component-level settings through `component_config.addconfig`, whose rows contain Field GUID, `custom_value` and `tabname`. Module parameters and component options are distinct stores; the implementation must deliberately read the intended source. Do not claim they synchronize automatically.
4. Attach the Module through the Component's `component_modules.addjoomla_modules` rows. Its `target=0` means compile and export, `1` compile only, `2` export only. This flag is distinct from the Module's site/administrator client. The documented compiler path uses this consuming-component attachment; no standalone compiler selector is assumed.
5. Save/reopen both root and child/nested settings, then validate the affected graph. Inspect emitted component options and module forms/manifest/code. Install, configure and publish the module in the correct client/position/menu context; save/reopen component options and module parameters independently, then exercise their actual consuming behaviour.

The [Module](../reference/joomla_module.md), [component module links](../reference/component_modules.md), [component configuration](../reference/component_config.md) and their linked JSON references give exact fields and nested options. A plugin follows its separate group/class/event path in the Extensions guide; do not substitute module client/position rules.

## 2. Build and test

Save and reopen the linked definitions. Compile and test the affected components together, correcting the maintained records as needed. Retain the [requested deliverables](../../workflows/delivery.md).

## 3. Publish only on request

Select the local component roots under **Joomla Components** and click **Push**. JCB includes the supported linked records and assets and uses the configured write branches. For project Powers, follow [Power approval and publication](publication-preflight.md). Preserve the user’s connections and report JCB’s messages, including partial results.

The following sections apply only to a separate remote comparison or reconstruction requested by the user.

## 4. Inspect the actual remote export

Fetch the candidate after Push and compare the exact before/after commits. Inspect the whole diff, including generated indexes and README files, settings and raw assets. Confirm:

- Only authorized destinations/branches changed, with no secret or unintended private content.
- The selected root and required linking records exist at the Config-defined paths. Parent keys, natural keys and shared identities remain correct.
- Code/collections/XML survive the documented serialization; no truncation, double encoding or accidental coercion occurred.
- Required dependency rows, supporting records and assets are present or have explicit external resolution. Power tokens and Field Types still need their separate checks.
- Index summaries agree with settings. Existing-item update and new-item create take different paths: the inspected setter accumulates index updates for newly created items; changed existing names/descriptions can leave stale index summaries. Inspect and repair an actual discrepancy in the candidate source using the contract instead of trusting the toast.
- No unrelated records were deleted or copied from the source instance merely to satisfy a missing link.

Run `bash tools/validate-package-repository.sh CANDIDATE_DIR`, adding ordered `--with SOURCE_DIR` inputs required by the graph as documented in [Tools](../../tools/README.md). Retain nonzero results and resolve or explicitly report them. Review a partial export before retrying: compare remote state first, correct the cause, and retry only the needed authorized operation. Never force-push over concurrent work.

## 5. Prove portability in a fresh instance

Follow [integration acceptance](validate-and-integrate.md), especially the fresh-instance round trip. Start a second JCB instance with no local candidate records, configure the candidate's actual **read** branch, explicitly prepare external Field Types/Powers, acquire the root, inspect saved records, compile the real component, install and exercise it. The source authoring instance can hide missing exports because it already contains dependencies and files.

If write testing is in scope, make a controlled saved change in that second instance, Push it to the isolated candidate, inspect its remote diff, then Pull the resulting revision into a third clean instance or a clean preserved checkpoint. Record exact revisions and compare substantive data, not local numeric IDs or legitimately generated metadata. A second no-change export is a useful stability check; report any drift instead of normalizing it away without evidence.

Return the requested comparison or reconstruction results, including which stages were verified.
