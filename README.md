# dsh-auto-continue

**Auto-continue for DeepSeek Harness** — reissues an interrupted task for **every open session**, not only the currently selected one. A task interrupted in any project directory keeps going after its session has rehydrated.

Standalone client plugin extracted from the DeepSeek Harness fork's conversation enhancements.

## Why this version

The controller checks the durable session log as authority:

- A session is continued only when it sits **open** with an **interrupted** assistant turn (never a finished reply).
- It observes **all listed sessions**, so switching projects never strands a task.
- In-flight dedup prevents tight resume loops; a failed admission waits for a later reconnect instead of retrying against an unavailable host.

## Install

```sh
dsh plugin --profile web add dsh-auto-continue
```

## How it works

1. Watches `sessions.list` for every open session.
2. On each session change, checks `needsContinuation`: open, not running, no pending/queue, and the last human turn has no finished assistant reply.
3. Re-prompts with a continuation message (`session.prompt(..., 'queue')`), letting the agent continue from its existing durable history.

## Development

```sh
pnpm install
pnpm typecheck
pnpm build
```

## License

MIT
