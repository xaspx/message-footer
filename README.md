# Message Footer Skill

A simple OpenClaw skill to generate consistent, metadata-rich footers for agent messages.

## Installation

This skill should be located in your `skills/message-footer/` directory.

## Configuration

You can configure which fields appear in the footer by running `scripts/set_config.js`.

### Commands

**Update configuration:**
```bash
node scripts/set_config.js showModel=true showTokens=true showTimestamp=true showSessionId=true timezone="Asia/Jakarta"
```

The configuration is stored in `.footer-config.json` within the skill directory.

## Usage

To generate a footer, call `scripts/format.js` with the relevant metadata.

### CLI Example

```bash
node scripts/format.js model_name="gemini-3-flash" tokens_in=100 tokens_out=50 session_id="abc-123"
```
**Output:**
`[Model: gemini-3-flash | Tokens: 100/50 | 12:34 WIB | Session: abc-123]`

### Programmatic Usage

```javascript
const { getFooterString } = require('./scripts/format.js');

const footer = getFooterString({
  model_name: 'gemini-3-flash',
  tokens_in: 100,
  tokens_out: 50,
  session_id: 'abc-123'
});
console.log(footer);
```

## Metadata Fields

- `model_name`: The name of the LLM model used.
- `tokens_in`: Number of input tokens.
- `tokens_out`: Number of output tokens.
- `session_id`: Unique identifier for the current session.
- `timezone`: Timezone for the timestamp (default: "Asia/Jakarta").
