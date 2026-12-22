# Publish through JCB when requested

Use the [native operation](../../standards/repository-operations.md) requested by the user. Select local records in the relevant list. A prior Init or Pull is unnecessary. Do not inspect credentials, validate connections, limit destinations, edit branches or prepare a new repository for an ordinary Push.

## Components

In **Joomla Components**, select the new or updated components the user asked to publish, then **Push**. JCB handles the related definitions and supported assets. It uses the configured Packages repositories with usable write branches. The inspected exporter skips empty write branches and the literal value `default`. Several writable repositories are valid.

## Powers

For new project Powers to publish, use the **Approval** tab. Set **Approved** and choose the intended **Approved Paths** using the exact organisation/repository values. Preserve existing approvals. In **Powers**, select only the requested Powers and click **Push**. JCB applies both the write branch and approved path rules.

## Results

Read JCB’s messages for the requested records. Identify partial successes and unresolved writes before retrying. If the user asks for independent verification, compare the requested source or acquire it in a separate clean workspace and compile and exercise it. Report that check separately. Leave the working site open until its requested deliverables are secure.

## Source anchors

- [Repository helper](https://github.com/joomengine/Joomla-Component-Builder/blob/037752c7e6599aa4cec900138dfb61af7ee4ba8f/libraries/vendor_jcb/VDM.Joomla/src/Componentbuilder/Utilities/RepoHelper.php): `get`, `modelRepoDetails`, target pooling, duplicate keys and credential selection.
- [Repository form](https://github.com/joomengine/Joomla-Component-Builder/blob/037752c7e6599aa4cec900138dfb61af7ee4ba8f/admin/forms/repository.xml): target/provider/branch/override fields.
- [Common exporter](https://github.com/joomengine/Joomla-Component-Builder/blob/037752c7e6599aa4cec900138dfb61af7ee4ba8f/libraries/vendor_jcb/VDM.Joomla/src/Abstraction/Remote/Set.php): `items`, `save`, `canWrite`, `saveRepoMainSettings` and separate file writes.
- [Power exporter](https://github.com/joomengine/Joomla-Component-Builder/blob/037752c7e6599aa4cec900138dfb61af7ee4ba8f/libraries/vendor_jcb/VDM.Joomla/src/Componentbuilder/Power/Remote/Set.php): `targetRepo`, `createItem`, `createPower`, `updateItem`, `updatePower`.

For a separate request to establish a new source repository, see [repository creation](create-repository.md).
