# @bayendor/message-footer

Persistent, configurable message footer for OpenClaw agents. Appends compact footers to every response showing model, tokens, cost, time, and session metadata.

Designed for **open-source release** — install and it just works. Zero-config defaults, full configurability.

---

## Features

- **Zero-config defaults** — works immediately on install
- **Configurable fields** — model, tokens, time, session, channels
- **Channel filtering** — show/hide footer per channel
- **Real-time pricing** — accurate cost estimation for 40+ models
- **Multiple interfaces** — CLI commands, direct script execution, programmatic API
- **Open-source ready** — MIT license, pull requests welcome

---

## Quick Start

### 1. Install

```bash
# Clone into your OpenClaw skills directory
git clone https://github.com/xaspx/message-footer.git \
  ~/.openclaw/workspace/skills/message-footer

# Or copy manually
cp -r message-footer ~/.openclaw/workspace/skills/
```

### 2. Enable in Agent

Add `message-footer` to your agent's skills list in `openclaw.json`:

```json
{
  "agents": {
    "list": [{
      "id": "main",
      "skills": ["message-footer", "other-skills"]
    }]
  }
}
```

### 3. Configure (Optional)

Edit `.footer-config.json`:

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

### 4. That's It

Every response will now include a footer:

```
[Model: glm-5.1 | Tokens: 500/200 (~$0.0024)]
```

---

## Configuration

### Config File

`.footer-config.json` in the skill directory.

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

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `model` | boolean | `true` | Show model name |
| `tokens` | boolean | `true` | Show input/output tokens + cost |
| `time` | boolean | `false` | Show timestamp |
| `session` | boolean | `true` | Show session ID |
| `timezone` | string | `"UTC"` | IANA timezone (e.g., `Asia/Jakarta`, `America/New_York`) |
| `channels` | array | `["*"]` | Channels to show footer on. `["*"]` = all |

### Supported Channels

- `whatsapp` — WhatsApp direct messages
- `telegram` — Telegram direct messages
- `discord` — Discord DM (coming soon)
- `*` — All channels

---

## Commands

All commands start with `/message-footer`.

### `/message-footer config`

Show current config with live preview.

```
=== Message Footer Config ===

Current status:
• Model: ✅ Enabled
• Tokens: ✅ Enabled
• Time: ❌ Disabled
• Session: ✅ Enabled
• Channels: whatsapp, telegram

========================================
FOOTER PREVIEW

[Model: glm-4.7 | Tokens: 500/200 (~$0.0024) | Session: whatsapp:direct:+62...]

How to change:
Type /message-footer toggle [field] to toggle field status.
Example: /message-footer toggle session to enable/disable session info.
...
```

### `/message-footer toggle [field]`

Toggle a single field on/off.

Fields: `model`, `tokens`, `time`, `session`

```
/message-footer toggle session
```

### `/message-footer toggle-on [field1] [field2] ...`

Enable specific fields.

```
/message-footer toggle-on model tokens time
```

### `/message-footer toggle-off [field1] [field2] ...`

Disable specific fields.

```
/message-footer toggle-off time session
```

### `/message-footer channel [channel1] [channel2] ...`

Set which channels display the footer.

```
/message-footer channel whatsapp telegram    # only these channels
/message-footer channel *                     # all channels
```

### `/message-footer on`

Enable footer globally.

### `/message-footer off`

Disable footer globally.

---

## CLI Usage

### Generate Footer

```bash
node scripts/format.js model_name=glm-5.1 tokens_in=500 tokens_out=200
```

Output: `` `[glm-5.1 | 500/200 (~$0.0024)]` ``

### View Config

```bash
node scripts/config_view.js
```

### Toggle Fields

```bash
node scripts/enable_fields.js model tokens session
node scripts/disable_fields.js time session
node scripts/toggle_flip.js model
```

### Channel Control

```bash
node scripts/set_channels.js whatsapp telegram
node scripts/set_channels.js *
```

---

## Programmatic API

```javascript
const { getFooterString, loadConfig, PRICING } = require('./scripts/format.js');

// Generate footer from metadata
const footer = getFooterString({
  model_name: 'glm-5.1',
  tokens_in: 500,
  tokens_out: 200,
  session_id: 'whatsapp:direct:+6281511933739',
  channel: 'whatsapp'
});

console.log(footer);
// → `[glm-5.1 | 500/200 (~$0.0024)]`

// Load current config
const config = loadConfig();

// Check pricing for a model
console.log(PRICING['glm-5.1']);
// → { input: 1.2, output: 4.0 }
```

---

## Supported Models

Pricing data for accurate cost estimation:

### Free Models
| Provider | Model | Cost |
|----------|-------|------|
| xiaomi | mimo-v2-flash, mimo-v2-pro, mimo-v2-omni | $0 / $0 |

### Z.AI (GLM)
| Model | Input ($/1M) | Output ($/1M) |
|-------|-------------|---------------|
| glm-5.1 | $1.20 | $4.00 |
| glm-5 | $1.00 | $3.20 |
| glm-5-turbo | $1.20 | $4.00 |
| glm-4.7 | $0.60 | $2.20 |
| glm-4.7-flash | $0.07 | $0.40 |

### MiniMax
| Model | Input ($/1M) | Output ($/1M) |
|-------|-------------|---------------|
| minimax-m2.7 | $0.30 | $1.20 |
| minimax-m2.5 | $0.30 | $1.20 |

### Moonshot
| Model | Input ($/1M) | Output ($/1M) |
|-------|-------------|---------------|
| kimi-k2.5 | $0.60 | $3.00 |

### OpenAI
| Model | Input ($/1M) | Output ($/1M) |
|-------|-------------|---------------|
| gpt-5.4-mini | $0.15 | $0.60 |
| gpt-5.4-nano | $0.20 | $1.25 |
| gpt-4o | $2.50 | $10.00 |

### Google
| Model | Input ($/1M) | Output ($/1M) |
|-------|-------------|---------------|
| gemini-2.5-pro | $1.25 | $10.00 |
| gemini-2.5-flash | $0.30 | $2.50 |

### DeepSeek
| Model | Input ($/1M) | Output ($/1M) |
|-------|-------------|---------------|
| deepseek-chat | $0.28 | $0.42 |

### Anthropic
| Model | Input ($/1M) | Output ($/1M) |
|-------|-------------|---------------|
| claude-sonnet-4.6 | $3.00 | $15.00 |
| claude-opus-4.6 | $5.00 | $25.00 |
| claude-haiku-4.5 | $1.00 | $5.00 |

### xAI
| Model | Input ($/1M) | Output ($/1M) |
|-------|-------------|---------------|
| grok-3 | $3.00 | $15.00 |
| grok-4-fast-reasoning | $0.20 | $0.50 |

Models not listed use `default` pricing ($0.25/$1.50 per 1M tokens).

---

## Scripts Reference

| Script | Purpose |
|--------|---------|
| `scripts/format.js` | Generate footer string from metadata |
| `scripts/config_view.js` | Display current config with live preview |
| `scripts/toggle_flip.js` | Toggle a single field on/off |
| `scripts/enable_fields.js` | Enable specific fields |
| `scripts/disable_fields.js` | Disable specific fields |
| `scripts/enable_all.js` | Enable all fields |
| `scripts/disable_all.js` | Disable all fields |
| `scripts/set_channels.js` | Set active channels |
| `scripts/toggle_footer.js` | Master on/off toggle |
| `scripts/channel_config.js` | Channel configuration helper |
| `scripts/set_config.js` | Bulk config setter |
| `scripts/interactive_config.js` | Interactive config menu |
| `scripts/command.js` | Unified command handler |

---

## Footer Format Examples

### Model + Tokens (default)
```
`[glm-5.1 | 500/200 (~$0.0024)]`
```

### All Fields Enabled
```
`[glm-5.1 | 500/200 (~$0.0024) | 09:34 WIB | Session: whatsapp:direct:+62...]`
```

### Session Only
```
`[Session: telegram:direct:2051306918]`
```

### Time Only
```
`[09:34 WIB]`
```

---

## Agent Integration

The agent should read `.footer-config.json` at response time and append the footer to every reply.

In your agent's SOUL.md or system prompt:

```markdown
## Message Footer (MANDATORY)
- EVERY reply MUST append a footer using the message-footer skill.
- Footer format: `[MODEL | TOKENS_IN/TOKENS_OUT (~Cost)]`
- Example: `[glm-5.1 | 500/200 (~$0.0024)]`
- Use `scripts/format.js` from message-footer skill to generate.
- This is non-negotiable. Every reply. No exceptions.
```

---

## Troubleshooting

### Footer not appearing?

1. Verify skill is in agent's skills list
2. Check `.footer-config.json` exists and is valid JSON
3. Verify `channels` array includes your current channel
4. Restart gateway: `openclaw gateway restart`

### Config not persisting?

- Config file `.footer-config.json` must be in the skill directory
- Check file permissions (must be readable/writable)

### Wrong pricing?

- Pricing is hardcoded in `scripts/format.js` `PRICING` object
- Submit a PR to update pricing for your provider

---

## Architecture

```
message-footer/
├── SKILL.md              # Skill definition for OpenClaw
├── README.md             # This file
├── package.json          # Package metadata
├── .footer-config.json   # User configuration (gitignored)
└── scripts/
    ├── format.js         # Core footer generation
    ├── config_view.js     # Config display + preview
    ├── toggle_flip.js     # Toggle single field
    ├── enable_fields.js   # Enable fields
    ├── disable_fields.js  # Disable fields
    ├── enable_all.js      # Enable all
    ├── disable_all.js    # Disable all
    ├── set_channels.js   # Channel control
    ├── toggle_footer.js   # Master on/off
    ├── channel_config.js  # Channel helper
    ├── set_config.js      # Bulk config
    ├── interactive_config.js  # Interactive menu
    └── command.js         # Unified command handler
```

---

## Changelog

### v1.2.0 (2026-04-06)
- Refactored SKILL.md for OpenClaw native command routing
- Unified `config_view.js` with King's desired output format
- Added `/message-footer toggle-on`, `/message-footer toggle-off` commands
- Added `/message-footer channel` command
- Added `/message-footer on/off` master toggle
- Added `command.js` unified command handler
- Updated SOUL.md and BOOTSTRAP.md for persistent footer enforcement
- Added comprehensive pricing data for 40+ models

### v1.1.0 (2026-04-04)
- Added multi-channel support with per-channel filtering
- Added `config_view.js` with live session model detection
- Fixed model detection from sessions.json
- Added CLI wrappers: `toggle-on.js`, `toggle-off.js`, `channel.js`
- Channel config supports multiple channels

### v1.0.0 (2026-04-03)
- Initial release
- Footer generation with model, tokens, time, session fields
- Configurable via `.footer-config.json`

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit changes: `git commit -am 'Add feature'`
4. Push: `git push origin feature/my-feature`
5. Submit a Pull Request

Pricing updates welcome — just edit `PRICING` in `scripts/format.js`.

---

## License

MIT — free to use, modify, distribute.

---

## Links

- GitHub: https://github.com/xaspx/message-footer
- OpenClaw Docs: https://docs.openclaw.ai
- Issues: https://github.com/xaspx/message-footer/issues
