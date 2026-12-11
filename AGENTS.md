# Project continuity

Before changing UI, copy, navigation, or interaction behavior, read [CODEX_UI_PREFERENCES.md](CODEX_UI_PREFERENCES.md).

Keep that file current when the user requests a change or corrects an earlier implementation. Record durable preferences and a short dated history entry for meaningful changes. Preserve existing preferences from other threads. The latest explicit user instruction takes precedence.

Distinguish a user request from a verified implementation. Check the code and Git state before reporting what is implemented, committed, pushed, or deployed. Never store credentials or environment variable values in these notes.

## Read only the context needed

1. Read README.md for setup and routes.
2. Use docs/CODEBASE_MAP.md to find the owning files.
3. Read docs/DEVELOPMENT.md for environment, verification, or handoff work.
4. For UI work, read the relevant sections of CODEX_UI_PREFERENCES.md.

Start with the task's owner and direct imports. Avoid dumping the full repository or large generated files into context. Reuse existing services and components. Keep documentation synchronized when routes, commands, integrations, or module ownership change.

Catalog seed, prune, R2 cleanup, and database reset operations change data. Inspect their scope and target before executing them. Preserve unrelated local changes from other threads.

A handoff should state what changed, which checks completed, what remains, and whether changes are local, committed, pushed, or deployed.
