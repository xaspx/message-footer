#!/usr/bin/env node
/**
 * @file config_view.js
 * Display current message-footer config with preview.
 */
const fs = require('fs');
const path = require('path');
const { getFooterString } = require('./format.js');

const CONFIG_FILE = path.join(__dirname, '..', '.footer-config.json');

function loadConfig() {
  if (!fs.existsSync(CONFIG_FILE)) {
    return { model: true, tokens: true, time: false, session: false, timezone: 'Asia/Jakarta', channels: ['*'] };
  }
  return JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
}

function displayConfig() {
  const config = loadConfig();
  const channels = config.channels || ['*'];
  const channelStr = channels.includes('*') ? 'All Channels (*)' : channels.join(', ');

  // Build status
  const lines = [];
  lines.push('=== Message Footer Config ===');
  lines.push('');
  lines.push('Current status:');
  lines.push('');
  lines.push(`• Model: ${config.model ? '✅ Enabled' : '❌ Disabled'}`);
  lines.push(`• Tokens: ${config.tokens ? '✅ Enabled' : '❌ Disabled'}`);
  lines.push(`• Time: ${config.time ? '✅ Enabled' : '❌ Disabled'}`);
  lines.push(`• Session: ${config.session ? '✅ Enabled' : '❌ Disabled'}`);
  lines.push(`• Channels: ${channelStr}`);
  lines.push('');

  // Build preview footer
  const previewChannel = channels.includes('*') ? 'whatsapp' : channels[0];
  const previewParts = [];
  if (config.model) previewParts.push('Model: glm-4.7');
  if (config.tokens) previewParts.push('Tokens: 500/200 (~$0.0024)');
  if (config.time) {
    const now = new Date();
    const t = now.toLocaleTimeString('id-ID', { timeZone: config.timezone || 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', hour12: false });
    previewParts.push(t + ' WIB');
  }
  if (config.session) previewParts.push('Session: ' + previewChannel + ':direct:+62...');

  const preview = previewParts.length > 0 ? `[${previewParts.join(' | ')}]` : '[Footer disabled]';

  lines.push('========================================');
  lines.push('FOOTER PREVIEW');
  lines.push('');
  lines.push(preview);
  lines.push('');
  lines.push('How to change:');
  lines.push('Type /message-footer toggle [field] to toggle field status.');
  lines.push('Example: /message-footer toggle session to enable/disable session info.');
  lines.push('Type /message-footer channel [channel1] [channel2] ... to set active channels.');
  lines.push('Example: /message-footer channel whatsapp to show footer only on WhatsApp.');
  lines.push('Example: /message-footer channel * to enable on all channels.');
  lines.push('');
  lines.push('Quick actions:');
  lines.push('Type /message-footer toggle-on [field1] [field2] ... to enable specific fields.');
  lines.push('Type /message-footer toggle-off [field1] [field2] ... to disable specific fields.');
  lines.push('Example: /message-footer toggle-on model tokens to enable model and tokens only.');
  lines.push('Example: /message-footer toggle-off time session to disable time and session only.');
  lines.push('');
  lines.push('───');
  lines.push('');
  lines.push(preview);

  console.log(lines.join('\n'));
}

displayConfig();
