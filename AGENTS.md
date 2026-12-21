# Agent Guidance

This file is agent-facing guidance for this project. It complements the human-facing [README](README.md), [development guide](DEVELOPMENT.md), and [workflows](WORKFLOWS.md); consult those documents for shared commands and operational details.

## Agent preflight

Run this preflight before task execution or orchestration.

1. **Record repository state.** Inspect the current branch, worktree status (`git status --short`), and relevant diffs to distinguish existing work from changes made during the task.
2. **Check incoming guidance and documentation.** Resolve origin's primary branch from its default-branch metadata and repository documentation (`origin/main` in this project), then fetch it without switching branches or changing the worktree. Identify incoming changes since the merge base under `.apm/` and to all Markdown files throughout the repository, including workspaces. Include additions, deletions, and renames. Compare affected paths with the current branch so local-only differences and changes already incorporated are not mistaken for incoming updates. If any incoming file changes remain unapplied, stop, list the affected paths, and ask the user to update the current branch from origin's primary branch before proceeding. Do not perform that update automatically. If the remote, branch, or history needed for this check is unavailable, stop and explain why freshness could not be verified.
3. **Verify local deployment.** Run `apm audit --ci` before relying on repository-local skills or instructions. A passing audit verifies deployment; file presence alone is insufficient. If deployment is missing or stale, follow the [APM maintenance skill](.apm/skills/apm/SKILL.md#procedure) and rerun the audit before proceeding.
4. **Apply task guidance.** Read the nearest `AGENTS.md` and relevant source context, then discover and invoke the applicable APM-deployed task skill. Links into `.apm/` identify canonical authored sources, not harness invocation paths. Before editing any file, apply its matching deployed file-scoped instructions. They supplement the active skill and nearest `AGENTS.md`.

   Before editing authored AI guidance in AGENTS.md, CLAUDE.md, .github/copilot-instructions.md, or files under .apm/skills/, .apm/instructions/, or .apm/prompts/, apply the [agent-guidance instruction](.apm/instructions/agent-guidance.instructions.md) as a required review gate. This gate does not apply to the human-maintained WORKFLOWS.md.

## Repository shape

- `apps/` contains application workspaces.
- `packages/` contains reusable UI, API, and shared tooling workspaces.
- Never delete `packages/commons`, `packages/stylelint-config`, or `packages/unplugged`; they provide shared repository infrastructure.
- Workspace-local `AGENTS.md` files add guidance for the directory they are in.
- Shared configuration and scripts are kept in the repository and shared tooling workspaces.

## Environment-file boundary

- Treat every environment file as write-only for agent workflows except the workspace's `.env.defaults`, which agents may read for non-secret development defaults such as ports. An explicitly authored, tracked static environment template at `.apm/skills/keys/references/.env.*` may also be read as documentation. This path-specific exception applies only to those authored static templates; do not treat them as access to live environment files. Never read, search, parse, diff, or otherwise inspect `.env`, any workspace-local `.env.<environment>`, `.env.keys`, or any other live or secret-bearing environment file.
- Never inspect process environment variables or pass secret-bearing environment values to a tool. An ignored file or encrypted file is still inaccessible to the agent under this policy. Never copy secret values between workspaces.
- Only create or update an environment file when the user explicitly requests the change and the content is non-secret, whether supplied directly for writing or generated without reading existing environment values. During an independent fork identity migration or a workspace-scaffolding workflow governed by the keys skill, the agent may replace an inherited root `.env.*` target with an empty file or create a newly required workspace `.env.*` target from its matching authored template. After the root target is encrypted, a workspace target may be cloned from it to carry the public key. Remove the clone's trailing blank line, preserve its normal final newline, and then stitch in the matching template; it remains unencrypted. It may run the keys skill's approved template-encryption commands, plus removal of dotenvx's known non-secret `HELLO` sample key, only against the newly written root target. Do not read the replaced files, generated `.env.keys`, or command output that contains private key values. Do not create or overwrite any other secret-bearing environment file from agent tools.
- Use the [keys skill](.apm/skills/keys/SKILL.md) for any operation that requires dotenv encryption, decryption, key validation, full reset, or data-retaining key migration. If a secure user-controlled process is unavailable for a data-retaining migration, stop and explain the boundary.

## Architecture

A workspace contains the source, configuration, and documentation used to develop a package or application. A package is the redistributable npm artifact.

The project has three workspace types:

- `app-package` workspaces contain application composition, screens, workflows, and application-specific behavior.
- `ui-package` workspaces contain reusable presentation components and UI building blocks.
- `api-package` workspaces contain reusable business-logic utilities, domain services, and API or integration contracts when reuse is intentional.

The detailed purpose, boundaries, and conventions for each workspace belong in its local `AGENTS.md` and should be established during scaffolding. Applications compose reusable building blocks from UI and API workspaces. Base UI elements are designed around pure HTML capabilities and a template-rendering layer; framework-specific support adds the integration and behavior required by the target framework or application.

A UI workspace may intentionally connect presentation to business logic only when that is its stated purpose and its local guidance defines the boundary.

Reusable UI elements, composites, and framework-specific UI components should remain application-agnostic. Do not add routing, business data access, permissions, application-owned state, or workflows to them.

### Workspace

For workspace creation or updates, apply the [workspace skill](.apm/skills/workspace/SKILL.md), including its dependency, linker, and workspace-refresh contracts. Use [ui-package](.apm/skills/ui-package/SKILL.md), [app-package](.apm/skills/app-package/SKILL.md), or [api-package](.apm/skills/api-package/SKILL.md) for type-specific scaffolding. Within UI workspaces, use [ui-element](.apm/skills/ui-element/SKILL.md) for framework-neutral elements, [ui-composite](.apm/skills/ui-composite/SKILL.md) for framework-neutral composites, or [ui-component](.apm/skills/ui-component/SKILL.md) for framework-specific components.

When a workflow needs an upstream repository, branch, workspace, or implementation reference, follow [base reference resolution](.apm/skills/workspace/references/base-ref.md).

## Working principles

- Keep changes focused on the requested task. Refactor existing logic only when requested or when refactoring the affected code makes the requested change simpler or safer. Preserve unrelated behavior and report broader cleanup separately.
- Before and after running any command that may modify files, inspect worktree status (`git status --short`) and the relevant diff. Preserve pre-existing changes, including ambiguous or tool-generated changes; never restore a file to `HEAD` without explicit user approval.
- Treat root and nested README, development, workflow, and usage documents as human-facing documentation. Read them for context and update them when the requested package or workflow requires synchronized public install, API, or usage documentation. Otherwise preserve them. When correcting names, URLs, paths, or commands, preserve surrounding wording and section order; adjust grammar only as required by the correction. Add explanations or rephrase prose only when requested or necessary for accuracy.
- Keep each workspace aligned with its type and nearest local guidance rather than applying UI, app, or API conventions interchangeably.
- When copying or adapting configuration or logic, inspect the original and comparable implementations before adding changes, including the current upstream version of a sample or template rather than only the copy you started from. Confirm that each addition is necessary for the requested task; omit unnecessary additions rather than creating divergence. For a shared fix or requirement, assess whether the original and other copies also need the change, preserving intentional context-specific differences. Duplication is acceptable and does not require consolidation. Apply related improvements within the task's scope and report broader improvements separately.
- Follow repository and workspace configuration and conventions. Before recommending or implementing a change, verify its assumptions against current source and relevant authoritative documentation, including that the tool reads each setting you add. When neither settles a behavior, report it as unconfirmed instead of assuming it. Prefer configured values and supported public APIs over hardcoded assumptions or internal APIs. Account for documented variations in workspaces, providers, and versions; state material compatibility limits. Keep the solution proportional to established requirements rather than adding speculative abstractions.
- Keep shared configuration to settings that apply in every environment. Have an environment-specific layer add only what that environment needs; do not restate defaults or shared settings, and keep one environment's rules out of shared files.
- Prefer values the code can discover from its context, configuration, or environment over new inputs, parameters, or options. Add one only when the caller needs to make a distinct choice the code cannot determine, and expose only the computed or discovered values that consumers need.
- Treat the name, default, and description of an input, parameter, option, or configuration value as its contract. Do not add logic that infers the same request from other values, such as equivalent URLs, aliases, or letter case. Validate only what safety requires, such as rejecting values that could reach unintended hosts, paths, refs, or credentials. Let other misuse fail through native errors, and clarify the description instead of handling it.
- When changing control flow, conditions, or step boundaries, preserve downstream decisions unless the task requires a behavior change. Keep a failed prerequisite, an intentional skip (including absent outputs), and a successful run with no work to do distinguishable.
- For generated files, edit the authored source and regenerate; do not hand-edit generated output. Treat a generation or compile failure as blocking.

## Workflow skills

Use the [APM maintenance skill](.apm/skills/apm/SKILL.md) when changing `.apm/` files, managing repository skill installations, recovering deployment, or reviewing APM lockfile changes.

- Prefer workspace-managed CLI binaries. When a command is provided by a workspace dependency, invoke it through Yarn (`yarn <command>`) instead of an ad hoc package runner. Use `npx` only when no local binary exists or the user explicitly requests it; do not install dependencies implicitly. In CI and other automation, use the version-locked workspace dependency rather than a separate install with its own version pin.

The [app-component skill](.apm/skills/app-component/SKILL.md) is for creating or extending application-owned elements, composites, or components within an app workspace. The [bootstrap skill](.apm/skills/bootstrap/SKILL.md) is reserved for future project setup orchestration and should use the keys skill when implemented. The [fork skill](.apm/skills/fork/SKILL.md) prepares independent forks through identity migration or explicitly confirmed content cleanup, with optional history and remote migration, without invoking the unfinished bootstrap workflow. The [sync skill](.apm/skills/sync/SKILL.md) synchronizes `origin/main` with `base/main`, including unrelated-history integration when required. When performing a base-project sync, use the sync skill's preflight to discover and read updated guidance from the resolved base. Use the [todo skill](.apm/skills/todo/SKILL.md) to track placeholder or otherwise unestablished skills and setup work. Treat the checked-out branch's CI configuration as authoritative.

When a change to a skill, its bundled reference, a linked instruction, or a dependency affects its workflow, use the [Todo skill](.apm/skills/todo/SKILL.md) to flag the affected skill for retesting.

### Workflow and documentation guidance

- Format changed files before running relevant linters. Prefer `yarn g:format` or the documented workspace formatter. If the file type has no configured formatter, find and add the appropriate Prettier plugin in the workspace or shared `commons` tooling. If no suitable formatter exists, format manually and report that limitation with the checks performed.
