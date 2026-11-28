---
name: todo
description: Track repository skills, setup work, and other tasks that have been requested but not yet established. Use when recording, reviewing, or completing deferred work.
---

# Todo

Maintain the references for deferred repository guidance, setup work, and other in-progress or not-yet-established tasks. The canonical registers are `.apm/skills/todo/references/skills.md` and `.apm/skills/todo/references/work.md`. Deployed skill copies are generated artifacts; never update their registers directly.

## Procedure

1. **Read the canonical register.** Read the relevant register under `.apm/skills/todo/references/` before adding or changing an item. If the Todo skill was loaded from a deployed target, resolve the repository's `.apm/skills/todo/` source instead of reading or writing the deployed copy.
2. **Record deferred work.** Add only work that is explicitly requested or discovered as a concrete gap. Record the scope, current state, and what is needed to complete it.
3. **Track unestablished skills.** List each skill by name only in the register. Keep its establishment criteria in its own `SKILL.md`; move it to testing once its procedure, boundaries, references, and validation expectations are defined.
4. **Flag skills for retesting.** When a change affects a stable skill's workflow, move its name from Stable skills to Skills in testing. Leave skills already in testing or still unestablished in their current lists.
5. **Mark stable skills.** Move a skill from testing to stable once representative end-to-end runs verify that it is ready for normal development. Formatting, static validation, and partial runs are not sufficient.
6. **Keep the scope narrow.** Do not implement deferred work while maintaining the register unless the user separately requests implementation.
7. **Verify the register.** Confirm that each skill appears only in its current status list, unrelated entries and placeholder files were preserved, and any changes were synchronized to the deployed copies.

## Registers

- `.apm/skills/todo/references/skills.md` — placeholder, testing, and stable skills.
- `.apm/skills/todo/references/work.md` — other deferred or in-progress work.
