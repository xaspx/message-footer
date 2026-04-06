---
name: message-footer
description: Persistent message footer for OpenClaw agents. Appends compact footers showing model, tokens, cost, time, and session. Configure via /message-footer commands. Zero-config on install.
---

# message-footer

Appends a consistent, compact footer to every agent response. Designed for open-source release — install and it just works.

## Status: Production Ready ✅

## Quick Start

1. Add `message-footer` to your agent's skills list
2. Every response automatically includes a footer
3. Configure via `/message-footer config`

## Commands

All commands start with `/message-footer`.

| Command | Description |
|---------|-------------|
| `/message-footer config` | Show current config with live preview |
| `/message-footer toggle [field]` | Toggle field on/off (model/tokens/time/session) |
| `/message-footer toggle-on [f1] [f2]` | Enable specific fields |
| `/message-footer toggle-off [f1] [f2]` | Disable specific fields |
| `/message-footer channel [c1] [c2]` | Set active channels |
| `/message-footer on` | Enable footer globally |
| `/message-footer off` | Disable footer globally |

## Config

`.footer-config.json`:

```json
{
  "model": true,
  "tokens": true,
  "time": false,
  "session": true,
  "timezone": "Asia/Jakarta",
  "channels": ["*"]
}
```

## Agent Instruction

Add to SOUL.md or system prompt:

```markdown
## Message Footer (MANDATORY)
- EVERY reply MUST append a footer using the message-footer skill.
- Footer format: `[MODEL | TOKENS_IN/TOKENS_OUT (~Cost)]`
- Example: `[glm-5.1 | 500/200 (~$0.0024)]`
- This is non-negotiable. Every reply. No exceptions.
```

## Footer Format

Default: `` `[glm-5.1 | 500/200 (~$0.0024)]` ``

All fields: `` `[glm-5.1 | 500/200 (~$0.0024) | 09:34 WIB | Session: whatsapp:direct:+62...]` ``

## Scripts

| Script | Purpose |
|--------|---------|
| `format.js` | Generate footer string |
| `config_view.js` | Display config + preview |
| `toggle_flip.js` | Toggle single field |
| `enable_fields.js` | Enable fields |
| `disable_fields.js` | Disable fields |
| `set_channels.js` | Set channels |
| `command.js` | Unified command handler |

See README.md for full documentation.
