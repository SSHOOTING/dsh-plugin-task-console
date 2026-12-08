# dsh-plugin-task-console

**A read-only live timeline of the current task: step, spend, tool results, anomalies and next step — see what is happening without changing it.**

One of 14 read-only observability plugins for the DSH agent lifecycle (theme: **Task Live Console**). It reads only metadata from session events — never prompts, tool bodies, or file contents — and makes no network calls. It does not pause, inject, retry, or terminate anything: observation only, no side effects.

![Real terminal output from /task-console](https://raw.githubusercontent.com/SSHOOTING/dsh-plugin-task-console/main/docs/demo.png)

## Install

```powershell
dsh plugin --profile web add dsh-plugin-task-console
```

Requires Node `^22.19.0 || >=24` and DSH `>=0.2.0-rc.2 <0.3.0`.

## 30-second demo

1. Use DSH normally for a few turns.
2. In any session, type `/task-console`.
3. You get a compact, read-only timeline of the last 12 events; use `/task-console --json` for machine-readable output.

```text
[task-console] 10 step(s) · 1 error(s) · ~2440 tokens · last=request/context
  [MODEL] request/header
  [MODEL] request/context
  [TOOL] tool/start
  [TOOL] tool/end
  [TOOL] tool/call
  [TOOL] tool/result
  [ERROR] error
  [TOOL] tool/result
  [INFO] assistant/message
  [MODEL] request/context
Read-only · no side effects · /task-console --json for machine output
```

## What it reads

Session event metadata only: event types, tool names, token counts, and route names. Credential-looking values are redacted before display. No file contents or prompts are read, stored, or transmitted.

## What it deliberately does not do

No pause, inject, retry, or terminate commands — those would require host mutation APIs and side effects. Earlier wording advertised them; v0.1.1 removed the claim to match actual behavior.

## License

MIT — SSHOOTING.
