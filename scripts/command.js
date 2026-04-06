#!/usr/bin/env node
/**
 * @file command.js
 * @description Unified command handler for /message-footer commands.
 * @version 3.0.0
 */

const fs = require('fs');
const path = require('path');

const CONFIG_FILE = path.join(__dirname, '..', '.footer-config.json');
const FIELDS = ['model', 'tokens', 'time', 'session'];

function loadConfig() {
  if (!fs.existsSync(CONFIG_FILE)) {
    const defaults = { model: true, tokens: true, time: false, session: true, timezone: 'Asia/Jakarta', channels: ['*'] };
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(defaults, null, 2));
    return defaults;
  }
  return JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
}

function saveConfig(config) {
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2));
}

function toggleField(config, field) {
  if (!FIELDS.includes(field)) return false;
  config[field] = !config[field];
  return true;
}

function showConfig(config, channel) {
  const status = (v) => v ? '✅ Enabled' : '❌ Disabled';
  const channels = config.channels || ['*'];

  let preview = '';
  const parts = [];
  if (config.model) parts.push('Model: glm-4.7');
  if (config.tokens) parts.push('Tokens: 1.2k/340 (~$0.0028)');
  if (config.time) parts.push('12:50 WIB');
  if (config.session) parts.push('Session: ' + (channel || 'whatsapp:direct:+6281511933739'));
  preview = parts.length > 0 ? `[${parts.join(' | ')}]` : '(footer empty — enable at least one field)';

  return `=== Message Footer Config ===
Current status:

• Model: ${status(config.model)}
• Tokens: ${status(config.tokens)}
• Time: ${status(config.time)}
• Session: ${status(config.session)}
• Channels: ${channels.join(', ')}

========================================
FOOTER PREVIEW

${preview}

How to change:
Type /message-footer toggle [field] to toggle field status.
Example: /message-footer toggle session to enable/disable session info.
Type /message-footer channel [channel1] [channel2] ... to set active channels.
Example: /message-footer channel whatsapp to show footer only on WhatsApp.
Example: /message-footer channel * to enable on all channels.

Quick actions:
Type /message-footer toggle-on [field1] [field2] ... to enable specific fields.
Type /message-footer toggle-off [field1] [field2] ... to disable specific fields.
Example: /message-footer toggle-on model tokens to enable model and tokens only.
Example: /message-footer toggle-off time session to disable time and session only.`;
}

function main() {
  const args = process.argv.slice(2);
  const config = loadConfig();

  if (args.length === 0) {
    console.log(showConfig(config));
    return;
  }

  const command = args[0].toLowerCase();

  if (command === 'config') {
    console.log(showConfig(config));
    return;
  }

  if (command === 'toggle') {
    const field = args[1]?.toLowerCase();
    if (!field || !FIELDS.includes(field)) {
      console.log(`Unknown field: "${field}". Valid fields: ${FIELDS.join(', ')}`);
      return;
    }
    toggleField(config, field);
    saveConfig(config);
    const action = config[field] ? 'enabled' : 'disabled';
    console.log(`✅ ${field} is now ${action}.\n\n${showConfig(config)}`);
    return;
  }

  if (command === 'toggle-on') {
    const fields = args.slice(1).map(f => f.toLowerCase());
    if (fields.length === 0) {
      console.log(`Usage: /message-footer toggle-on [field1] [field2] ...`);
      return;
    }
    let changed = [];
    for (const f of fields) {
      if (FIELDS.includes(f) && !config[f]) {
        config[f] = true;
        changed.push(f);
      }
    }
    saveConfig(config);
    console.log(`✅ Enabled: ${changed.join(', ') || 'none changed'}\n\n${showConfig(config)}`);
    return;
  }

  if (command === 'toggle-off') {
    const fields = args.slice(1).map(f => f.toLowerCase());
    if (fields.length === 0) {
      console.log(`Usage: /message-footer toggle-off [field1] [field2] ...`);
      return;
    }
    let changed = [];
    for (const f of fields) {
      if (FIELDS.includes(f) && config[f]) {
        config[f] = false;
        changed.push(f);
      }
    }
    saveConfig(config);
    console.log(`✅ Disabled: ${changed.join(', ') || 'none changed'}\n\n${showConfig(config)}`);
    return;
  }

  if (command === 'channel') {
    const rawArgs = args.slice(1);
    if (rawArgs.length === 0) {
      console.log(`Usage: /message-footer channel [channel1] [channel2] ...`);
      return;
    }
    // Handle '*' as wildcard for all channels
    const channels = rawArgs.map(c => c.toLowerCase());
    if (channels.includes('*') || channels.includes('all')) {
      config.channels = ['*'];
    } else {
      config.channels = channels;
    }
    saveConfig(config);
    console.log(`✅ Channels updated: ${config.channels.join(', ')}\n\n${showConfig(config)}`);
    return;
  }

  console.log(`Unknown command: "${command}". Valid commands: config, toggle, toggle-on, toggle-off, channel`);
}

main();
