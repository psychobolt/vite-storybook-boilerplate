---
description: Repository shell, workflow, and automation script conventions.
applyTo: '**/*.{sh,bash},**/bin/**'
---

## Language

- Use shell for straightforward commands. For new logic that needs structured data parsing, nontrivial branching, or complex shell quoting, prefer a small JavaScript script when Node.js is already available in that environment.

## Output and error handling

- Use built-in output and exit status instead of adding custom logging or error handling during initial setup.
- Check required prerequisites the command cannot verify, such as whether evidence matches the target revision. Otherwise, rely on native argument checks only if they reliably reject invalid or missing inputs and the failure reaches the caller.
- Keep output that another step, tool, or person uses: machine-readable data, reports, artifacts, and diagnostics that add actionable context. Preserve environment and configuration writes. Omit narration that repeats the step or command, and redundant success or failure logs.
- When removing output, preserve native diagnostics, stdout and stderr contracts, exit codes, and intentional best-effort behavior.

## Queries and result selection

- Fetch only information that is missing or needs a fresh lookup. Apply known filters at the source when the API or tool supports them. Keep local checks for properties the source filter does not guarantee; for example, query scope may identify where records are stored without establishing where they originated.
- When the decision depends on the latest eligible result, select it across all queried sources using the relevant timestamp and a deterministic tie-breaker before deciding whether to act. Do not let query order choose the result or fall back to an older actionable result under a latest-only policy.
