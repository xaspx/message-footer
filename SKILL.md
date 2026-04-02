# Message Footer Skill

Generates standardized message footers for OpenClaw agents.

## Description

This skill provides a consistent way to append metadata (model, tokens, time, session ID) to agent responses. It includes a configuration script to toggle fields and a formatting script to generate the string.

## Tools

### set_footer_config

Configure which fields appear in the message footer.

**Parameters:**
- `model`: boolean (default: true)
- `tokens`: boolean (default: true)
- `timestamp`: boolean (default: true)
- `session_id`: boolean (default: true)
- `timezone`: string (default: "Asia/Jakarta")

### get_footer

Generates the footer string based on the current configuration and provided metadata.

**Parameters:**
- `model_name`: string
- `tokens_in`: number
- `tokens_out`: number
- `session_id`: string

## Usage

1. Run `set_footer_config` to initialize/update `.footer-config.json`.
2. Use `get_footer` in your response logic to get the formatted string.

## Metadata

- **Name:** message-footer
- **Version:** 1.0.0
- **Author:** David Bayendor
- **Category:** utility
