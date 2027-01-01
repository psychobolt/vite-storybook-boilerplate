# CI evidence

## Log identity and storage

- For interactive and automated diagnosis, follow the diagnosis workflow's log directory and naming convention. If no directory is configured, use `.temp/<provider>/ci/` scoped to the execution.
- Match logs by repository, run, attempt (where applicable), and exact ID, never by display name. Use the job ID, then the step ID, then a unique log ID.
- If no naming convention is configured, choose the job name, then the step name, independently of the ID. Use `<name>-<id>.log` with a filesystem-safe, lowercase, hyphenated name, or `<id>.log` if no usable name exists.

## Collection and reuse

- Ignore unfinished downloads (including `.partial` files), failed downloads, and empty files. Reuse complete logs or clearly identified excerpts that answer the diagnostic question. Missing or truncated logs never establish that a check passed.
- Skip downstream aggregation logs when upstream failures fully explain the result. Fetch them only if additional diagnostic evidence is needed.
- Resolve metadata as needed. Fetch only missing, stale, or insufficient evidence and save it in the resolved directory without overwriting existing logs. Preserve full logs at the source when filtering results.
