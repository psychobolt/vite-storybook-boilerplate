# Base Reference Resolution

When a skill needs a base reference—including the upstream repository and branch used for synchronization, or a base workspace or implementation—resolve it in this order:

1. **Prefer authoritative references.** Use an explicit user-provided reference, repository documentation, and configured Git remotes first. Validate the resolved branch or path before using it. An explicitly supplied `BASE_REF` may be used as a non-secret reference within the [environment-file boundary](../../../../AGENTS.md#environment-file-boundary).
2. **Use local sibling checkouts only as a last resort.** If those sources do not yield a usable reference because, for example, the documented upstream is inaccessible, inspect sibling directories adjacent to the workspace root for a likely local checkout, such as `../base-project`. This is not an equivalent source of truth. Verify its repository identity, remotes, branch, and requested path, and report that the local fallback was used.
3. **Refresh a usable fallback when possible.** Before using a sibling checkout, inspect its worktree and refs. When its `origin` is accessible, refresh its refs and synchronize its relevant branch without discarding local changes or pushing. A current fetched remote ref may be used without changing the sibling worktree.
4. **Fail closed when the fallback is untrusted.** If the sibling checkout cannot be verified or synchronized, stop and ask the user for a new base reference. Do not silently use stale local files after all other reference sources have failed.
