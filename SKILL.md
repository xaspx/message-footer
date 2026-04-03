---
name: message-footer
description: Generate consistent message footers for OpenClaw responses. Use when you need to show the active model, token usage, time, or session metadata in a compact footer, or when adjusting footer fields and formatting behavior.
---

# Message Footer Skill

Generate a compact footer for agent messages.

## Workflow
1. Read `.footer-config.json` from the skill directory.
2. Respect the current keys: `model`, `tokens`, `time`, `session`, `timezone`.
3. Use `scripts/format.js` to build the footer string.
4. Keep the footer short. Avoid duplicate or manual footer blocks.

## Notes
- `tokens` should include estimated cost when the model is known.
- `time` uses the configured timezone.
- `session` should stay off unless session visibility is explicitly needed.
