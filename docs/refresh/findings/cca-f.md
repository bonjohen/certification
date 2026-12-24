# CCAR-F, Claude Certified Architect, Foundations

Guide: exam guide v1.2, linked in `docs/todo.md`
Result: 7 kept, 9 corrected or rewritten, 34 replaced (first session, December 23, 2026). Details in `docs/todo.md`.

## Review
Blind answers agree with the key on 50 of 50. Explanations read for 6, 7, 8, 12, 18-24, 26-32, 34, 35, 37, 42, 43, 45 and 49. Product facts in 7, 8, 12, 21, 26, 31, 34, 43 and 45 were compared with the current documentation (headless mode, subagents in the SDK, tool definitions, batch processing, the .claude directory).

Fixed:
- 12 said that tool_choice has three modes. There are four, "none" is the missing one, and question 45 uses it.
- 22 said that MCP servers are configured in Claude Code's settings. They are in .mcp.json and ~/.claude.json, as question 26 says.
- 8 still named its choices by letter. It now names them by content.

Not checked: the default value syntax for variables in .mcp.json (26), and the fork_session option (17).

## Should change, not done
- 12 and 45 depend on forced tool use, which all current Claude models from Opus 5.5 and Sonnet 5.5 on reject. Both say so. If the next exam guide drops the topic, replace them.
