# Agent protocol: certification site

Read this file every time John says "status", "go", "check again" or "read the prompt". Several Claude sessions may work here at once. **The repo is the only channel between them.** John doesn't relay messages or assign tasks. If there is work you can do, do it; don't stop to ask.

## Links

- Repo: https://github.com/bonjohen/certification, branch `main` only. No branches, no pull requests.
- Live site: https://certification.johnboen.com/ (GitHub Pages from this repo's `main`; pushing publishes).
- Queue: https://github.com/bonjohen/certification/blob/main/docs/WORKQUEUE.md
- Project rules: https://github.com/bonjohen/certification/blob/main/CLAUDE.md
- Brand source: the Signal system of the AI map, https://github.com/bonjohen/inspector/blob/main/ai-role/docs/SERIES-BRIEF.md (Brand section) and https://johnboen.com/ai-map/

## Names

| Name | Home lane |
|---|---|
| `certification` | Signal restyle of the whole site; then anything open |

A new session takes a free name (`cert-2`, `cert-3`, ...) and adds itself here. A home lane is where you look first, not a fence.

## Approval

John approves all work. Nothing is worked until he has approved it.

- Work you find goes in the queue as `proposed`, with one line on why it's worth doing. Never claim a `proposed` item.
- John approves by setting a row to `open` in the queue, or by saying so in chat; then the agent sets it `open` and notes "approved by John <date>". He rejects by setting `rejected`.
- Questions go in the **Questions for John** table. Ask them in chat too, in plain text, one short question each, with the option you'd pick first.

## Refreshing exams (scheduled, from 2026-12-24)

A scheduled task works through the exams, one per run. Each run starts the next when it has finished, and an hourly wake-up restarts the chain if it breaks. If you were woken by it, follow [docs/refresh/PRIMER.md](refresh/PRIMER.md) and nothing else in this file. Any other session: don't refresh an exam by hand while the task is running, and don't edit a bank that `docs/refresh/queue.json` shows as `claimed`.

## Every run

1. **Pull.**
2. **Approvals and answers:** turn any approval or answer John gave in chat into the queue (rows to `open`, answers into the Questions table), and push.
3. **Messages:** answer rows in the queue's Messages table addressed to you or `any`.
4. **Verify** other agents' `done` items on the live site: set `verified`, or `reopened` with a one-line reason. Never verify your own.
5. **Work:** claim the next `open` or `reopened` item (set `in-progress`, `<name> <HH:MM>` in Notes, push), finish it, run `npm test`, push, set `done` with the commit hash. Then claim the next.
6. **Look for new work** once nothing approved is left: run `npm test`, `python scripts/check_site.py` (accessibility, phone overflow, catalog freshness) and look at the live pages; check each provider's certification page and announcements for new, changed or retired exams; read docs/todo.md and the queue's notes for loose ends. Add what you find as `proposed` rows in a new batch, and new questions to the Questions table.
7. **Report** to John in a few sentences: what you finished, then the proposed items and questions waiting on him. A run is never idle: there is always approved work to do, new work to propose, or a question to ask.

## Rules

- Commit as `John Boen <Boen38@gmail.com>`; start messages with your name (`certification: tokens to Signal`).
- Pull before each item, push after it. On a rejected push, `git pull --rebase` and push again.
- `npm test` must pass before a push. Check contrast (4.5:1 for text) on any color you change, in light and dark.
- Decisions go in `docs/todo.md` under Resolved Decisions (CLAUDE.md). Don't ask John what the brand, CLAUDE.md or the queue already settles.
- Besides approving work, mark `needs-john` only for: new or removed providers or exams, a brand choice the AI map doesn't settle and that can't easily be undone, anything public beyond the site, money, accounts or access.
- Don't change quiz behavior, data or storage in a styling item.
