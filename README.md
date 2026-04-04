# @bayendor/message-footer

Standardized message footer generator for OpenClaw agents. Produces compact, configurable footers showing model, token usage, cost estimate, time, and session metadata.

## Install

Place in your `skills/message-footer/` directory under the OpenClaw workspace.

## Config

Footer behavior is controlled by `.footer-config.json` in the skill directory.

```json
{
  "model": true,
  "tokens": true,
  "time": false,
  "session": true,
  "timezone": "Asia/Jakarta",
  "channels": ["whatsapp", "telegram"]
}
```

| Key | Default | Description |
|-----|---------|-------------|
| `model` | `true` | Show active model name |
| `tokens` | `true` | Show input/output tokens and estimated cost |
| `time` | `false` | Show current time in configured timezone |
| `session` | `true` | Show session identifier |
| `timezone` | `"UTC"` | Timezone for the time field |
| `channels` | `["*"]` | Which channels display the footer |

## Usage

### Generate Footer

```bash
node scripts/format.js model_name="glm-5.1" tokens_in=1200 tokens_out=350 session_id="telegram:direct:12345" channel="telegram"
```

Output: `[Model: glm-5.1 | Tokens: 1.2k/350 (~$0.0023) | Session: telegram:direct:12345]`

### Programmatic

```javascript
const { getFooterString } = require('./scripts/format.js');

const footer = getFooterString({
  model_name: 'glm-5.1',
  tokens_in: 1200,
  tokens_out: 350,
  session_id: 'telegram:direct:12345',
  channel: 'telegram'
});
```

### View Config

```bash
node scripts/config_view.js
```

Reads the active session from OpenClaw's `sessions.json` and shows a live footer preview with the current model.

### Channel Control

```bash
node scripts/set_channels.js whatsapp telegram   # show on these channels only
node scripts/set_channels.js *                    # show on all channels
```

### Toggle Fields

```bash
# Enable specific fields
node scripts/enable_fields.js model tokens session

# Disable specific fields
node scripts/disable_fields.js time session

# Enable or disable all
node scripts/enable_all.js
node scripts/disable_all.js
```

### Quick Toggles (CLI wrappers)

```bash
/message-footer toggle-on model tokens
/message-footer toggle-off time session
/message-footer config
/message-footer channel whatsapp telegram
```

## Scripts

| Script | Purpose |
|--------|---------|
| `scripts/format.js` | Build footer string from parameters |
| `scripts/config_view.js` | Display current config + live preview |
| `scripts/enable_fields.js` | Enable specific fields |
| `scripts/disable_fields.js` | Disable specific fields |
| `scripts/enable_all.js` | Enable all fields |
| `scripts/disable_all.js` | Disable all fields |
| `scripts/set_channels.js` | Set active channels |
| `scripts/channel_config.js` | Channel configuration helper |
| `scripts/set_config.js` | Bulk config setter |
| `scripts/toggle_flip.js` | Flip a single field |
| `scripts/toggle_footer.js` | Master on/off toggle |
| `scripts/interactive_config.js` | Interactive config menu |

## Cost Estimation

Token cost is estimated automatically based on known model pricing. Models without pricing data show `~$0.0000`.

## Live Model Detection

`config_view.js` reads the active model from OpenClaw's `sessions.json` using multiple fallback paths:

1. `sessionData.model` (top-level)
2. `sessionData.systemPromptReport.model` (nested)
3. `sessionData.status.model` (status block)

## Changelog

### v1.1.0 (2026-04-04)
- Added multi-channel support with per-channel filtering
- Added `config_view.js` with live session model detection
- Fixed model detection from `sessions.json` (nested `systemPromptReport.model`)
- Added `enable_fields.js` / `disable_fields.js` with error handling
- Added CLI wrappers: `toggle-on.js`, `toggle-off.js`, `channel.js`
- Channel config now supports multiple channels: `["whatsapp", "telegram"]`
- Token field alias: both `token` and `tokens` accepted

### v1.0.0 (2026-04-03)
- Initial release
- Footer generation with model, tokens, time, session fields
- Configurable via `.footer-config.json`
- UTC timezone default

## License

MIT
