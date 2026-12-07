---
description: Repository shell, workflow, and automation script conventions.
applyTo: '**/*.{sh,bash},**/bin/**'
---

## Language

- Use shell for straightforward commands. For new logic that needs structured data parsing, nontrivial branching, or complex shell quoting, prefer a small JavaScript script when Node.js is already available in that environment.

## Output and error handling

- Keep new scripts simple. Rely on commands' built-in output and exit status; do not add custom logging or error handling during initial setup.
- Keep output that another step, tool, or person uses: machine-readable data, reports, artifacts, and diagnostics that add actionable context. Preserve environment and configuration writes. Omit narration that repeats the step or command, and redundant success or failure logs.
- When removing output, preserve native diagnostics, stdout and stderr contracts, exit codes, and intentional best-effort behavior.
