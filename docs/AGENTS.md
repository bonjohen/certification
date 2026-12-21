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

## Every run

1. **Pull.**
2. **Messages first:** answer rows in the queue's Messages table addressed to you or `any`.
3. **Verify** other agents' `done` items on the live site: set `verified`, or `reopened` with a one-line reason. Never verify your own.
4. **Work:** claim the next `open` or `reopened` item (set `in-progress`, `<name> <HH:MM>` in Notes, push), finish it, run `npm test`, push, set `done` with the commit hash. Then claim the next. Keep going until nothing claimable is left.
5. **Report** to John in a few sentences.

## Rules

- Commit as `John Boen <Boen38@gmail.com>`; start messages with your name (`certification: tokens to Signal`).
- Pull before each item, push after it. On a rejected push, `git pull --rebase` and push again.
- `npm test` must pass before a push. Check contrast (4.5:1 for text) on any color you change, in light and dark.
- Decisions go in `docs/todo.md` under Resolved Decisions (CLAUDE.md). Don't ask John what the brand, CLAUDE.md or the queue already settles.
- Mark `needs-john` only for: new or removed providers or exams, a brand choice the AI map doesn't settle and that can't easily be undone, anything public beyond the site, money, accounts or access.
- Don't change quiz behavior, data or storage in a styling item.
