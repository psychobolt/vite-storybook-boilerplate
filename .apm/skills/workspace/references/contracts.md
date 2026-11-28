# Workspace Contracts

Read the relevant sections when changing dependencies, linker integration, manifests, lockfiles, names, or workspace paths. Follow the [shared workspace procedure](../SKILL.md#procedure) for workspace creation and updates.

## Package dependency contract

Classify dependencies by how the workspace uses them and whether they appear in runtime output or emitted declarations. Keep packages used only by build tools, Storybook, tests, linting, formatting, or declaration generation in `devDependencies`. If a local workspace package is required at runtime, treat it as a runtime dependency. When the consuming workspace produces a public package, list that consumer requirement in `peerDependencies` and document its installation in the workspace README. For redistributable packages, treat a type-only import as a consumer dependency when it appears in emitted declarations. Classify it as a regular dependency or peer dependency according to the package's public contract; keep it in `devDependencies` only when the type is erased or remains internal to the package.

When a `resolutions` fix targets a transitive dependency rather than a declared direct dependency, identify its actual parent in the resolved dependency graph and use a parent-qualified selector, such as `parent/child`, instead of a bare child package name. Follow [Yarn's resolution selector syntax](https://yarnpkg.com/configuration/manifest#resolutions), adding a parent version qualifier when needed to target the intended dependency edge, and verify the resolved result.

Use the repository's documented package-manager workflow to update manifests and lockfiles.

## Non-PnP workspace integration

For a workspace intentionally excluded from Plug'n'Play (PnP):

- Add its workspace path to the root `.yarnrc.yml` `pnpIgnorePatterns`.
- Keep each workspace package reference in the manifest section required by the package contract—`dependencies`, `devDependencies`, `peerDependencies`, or `optionalDependencies`—and preserve its `workspace:` protocol or explicit version metadata. Do not replace that package dependency entry with a portal.
- Add a relative `portal:` resolution in the non-PnP workspace's `resolutions` for each workspace package that it must resolve through the non-PnP linker. Keep those paths synchronized when referenced workspaces move or are renamed.

## Workspace refresh

After changing workspace manifests, package names, workspace registration, lockfiles, or workspace paths, always complete the refresh, even for metadata-only edits or unchanged dependency ranges. Use the repository and workspace linker configuration to determine the affected scope: run `yarn install` from the repository root for affected PnP workspaces, and run `yarn bootstrap` for affected non-PnP workspaces. If both scopes are affected, run `yarn install` before `yarn bootstrap`. Review generated changes, including bootstrap output, under the [working principles](../../../../AGENTS.md#working-principles). If a required command fails, stop before dependent commands and report the failure.
