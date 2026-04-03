# Message Footer Skill

A simple OpenClaw skill to generate consistent, metadata-rich footers for agent messages.

## Installation

This skill should be located in your `skills/message-footer/` directory.

## Configuration

The footer reads `.footer-config.json` from the skill directory.

Current keys:
- `model`
- `tokens`
- `time`
- `session`
- `timezone`

Set values with `scripts/set_config.js`. Example:
```bash
node scripts/set_config.js model=true tokens=true time=false session=false timezone=UTC
```

## Usage

Generate the footer with `scripts/format.js` and pass runtime metadata.

### CLI Example

```bash
node scripts/format.js model_name="openai-codex/gpt-5.4-mini" tokens_in=100 tokens_out=50 session_id="abc-123"
```
**Output:**
`[Model: openai-codex/gpt-5.4-mini | Tokens: 100/50 (~$0.0003)]`

### Programmatic Usage

```javascript
const { getFooterString } = require('./scripts/format.js');

const footer = getFooterString({
  model_name: 'openai-codex/gpt-5.4-mini',
  tokens_in: 100,
  tokens_out: 50,
  session_id: 'abc-123'
});
console.log(footer);
```
