#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const CONFIG_FILE = path.join(__dirname, '..', '.footer-config.json');

const PRICING = {
  'google/gemini-3.1-flash-lite-preview': { input: 0.25/1000000, output: 1.50/1000000 },
  'google/gemini-3-flash-preview': { input: 0.50/1000000, output: 3.00/1000000 },
  'default': { input: 0.25/1000000, output: 1.50/1000000 }
};

function getFooterString(metadata = {}) {
  let config = {};
  if (fs.existsSync(CONFIG_FILE)) {
    try {
      config = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
    } catch (e) {
      console.error('Error reading footer config file:', e.message);
    }
  }

  const { model_name, tokens_in, tokens_out, session_id } = metadata;
  const parts = [];

  if (config.model && model_name) {
    parts.push(`Model: ${model_name}`);
  }

  if (config.tokens && tokens_in !== undefined && tokens_out !== undefined) {
    const prices = PRICING[model_name] || PRICING['default'];
    // Handle 'k' suffixes in input strings if passed
    const cleanIn = parseFloat(tokens_in);
    const cleanOut = parseFloat(tokens_out);
    const cost = (cleanIn * prices.input) + (cleanOut * prices.output);
    parts.push(`Tokens: ${tokens_in}/${tokens_out} (~$${cost.toFixed(4)})`);
  }

  if (config.time) {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('id-ID', {
      timeZone: config.timezone || 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    parts.push(`${timeStr} WIB`);
  }

  if (config.session && session_id) {
    parts.push(`Session: ${session_id}`);
  }

  // Wrap in code block for monospaced/code-like appearance
  return parts.length > 0 ? `\`[${parts.join(' | ')}]\`` : '';
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const metadata = {};
  args.forEach(arg => {
    const [key, value] = arg.split('=');
    metadata[key] = value;
  });
  console.log(getFooterString(metadata));
}

module.exports = { getFooterString };
