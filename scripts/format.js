#!/usr/bin/env node
/**
 * Message Footer Formatter
 * Used by message-footer skill to generate consistent footers.
 * Auto-imported by agents that have message-footer in their skills list.
 */
const fs = require('fs');
const path = require('path');

const CONFIG_FILE = path.join(__dirname, '..', '.footer-config.json');

// Real pricing from provider APIs (per 1M tokens)
const PRICING = {
  // === FREE MODELS ===
  'xiaomi/mimo-v2-flash':    { input: 0, output: 0 },
  'xiaomi/mimo-v2-pro':      { input: 0, output: 0 },
  'xiaomi/mimo-v2-omni':     { input: 0, output: 0 },
  'xiaomi/mimo-v2-flash-pro':{ input: 0, output: 0 },
  'openai/gpt-5.4-mini':     { input: 0.15, output: 0.6 },
  'openai/gpt-5.4-nano':     { input: 0.2, output: 1.25 },
  'deepseek/deepseek-chat':  { input: 0.28, output: 0.42 },

  // === Z.AI (GLM) ===
  'zai/glm-5.1':      { input: 1.2, output: 4.0 },
  'zai/glm-5':        { input: 1.0, output: 3.2 },
  'zai/glm-5-turbo':  { input: 1.2, output: 4.0 },
  'zai/glm-4.7':      { input: 0.6, output: 2.2 },
  'zai/glm-4.7-flash':{ input: 0.07, output: 0.4 },

  // === MiniMax ===
  'minimax/minimax-m2.7': { input: 0.3, output: 1.2 },
  'minimax/minimax-m2.5': { input: 0.3, output: 1.2 },

  // === Moonshot ===
  'moonshot/kimi-k2.5': { input: 0.6, output: 3.0 },

  // === OpenAI ===
  'openai/gpt-5.4':    { input: 2.5, output: 15.0 },
  'openai/gpt-5.4-pro':{ input: 30.0, output: 180.0 },
  'openai/gpt-5.3':    { input: 1.75, output: 14.0 },
  'openai/gpt-5-mini': { input: 0.25, output: 2.0 },
  'openai/gpt-4o':     { input: 2.5, output: 10.0 },
  'openai/gpt-4o-mini':{ input: 0.15, output: 0.6 },
  'openai/o1':         { input: 15.0, output: 60.0 },
  'openai/o3':         { input: 2.0, output: 8.0 },

  // === Google ===
  'google/gemini-2.5-pro':   { input: 1.25, output: 10.0 },
  'google/gemini-2.5-flash': { input: 0.3, output: 2.5 },
  'google/gemini-3.1-pro':   { input: 2.0, output: 12.0 },
  'google/gemini-3.1-flash-lite': { input: 0.25, output: 1.5 },

  // === Anthropic ===
  'anthropic/claude-sonnet-4.6': { input: 3.0, output: 15.0 },
  'anthropic/claude-opus-4.6':  { input: 5.0, output: 25.0 },
  'anthropic/claude-haiku-4.5': { input: 1.0, output: 5.0 },

  // === xAI ===
  'xai/grok-3':             { input: 3.0, output: 15.0 },
  'xai/grok-3-mini':        { input: 0.3, output: 0.5 },
  'xai/grok-4-fast-reasoning': { input: 0.2, output: 0.5 },

  // === Fallback ===
  'default': { input: 0.25, output: 1.5 }
};

const DEFAULT_CONFIG = {
  model: true,
  tokens: true,
  time: false,
  session: false,
  timezone: 'Asia/Jakarta',
  channels: ['*']
};

function loadConfig() {
  if (fs.existsSync(CONFIG_FILE)) {
    try {
      return { ...DEFAULT_CONFIG, ...JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8')) };
    } catch (e) {
      // Malformed config — use defaults
    }
  }
  return DEFAULT_CONFIG;
}

function getPricing(modelName) {
  return PRICING[modelName] || PRICING['default'];
}

function getFooterString(metadata = {}) {
  const config = loadConfig();
  const {
    model_name,
    tokens_in,
    tokens_out,
    session_id,
    channel
  } = metadata;

  // Channel filter
  const allowed = config.channels || ['*'];
  if (allowed.length > 0 && !allowed.includes('*') && channel && !allowed.includes(channel)) {
    return '';
  }

  const parts = [];

  if (config.model && model_name) {
    // Short display name
    const short = model_name
      .replace('opencode-go/', '')
      .replace('minimax/', '')
      .replace('xiaomi/', '')
      .replace('zai/', '')
      .replace('openai/', '')
      .replace('google/', '')
      .replace('anthropic/', '')
      .replace('xai/', '')
      .replace('deepseek/', '')
      .replace('moonshot/', '');
    parts.push(short);
  }

  if (config.tokens && tokens_in != null && tokens_out != null) {
    const prices = getPricing(model_name);
    const costIn = (tokens_in / 1000000) * prices.input;
    const costOut = (tokens_out / 1000000) * prices.output;
    const total = costIn + costOut;
    parts.push(`${tokens_in}/${tokens_out} (~$${total.toFixed(4)})`);
  }

  if (config.time) {
    const now = new Date();
    parts.push(now.toLocaleTimeString('id-ID', {
      timeZone: config.timezone || 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }) + ' WIB');
  }

  if (config.session && session_id) {
    // Short session ID
    const short = session_id.replace('agent:main:', '').substring(0, 8);
    parts.push('s:' + short);
  }

  return parts.length > 0 ? `\`[${parts.join(' | ')}]\`` : '';
}

// CLI entry
if (require.main === module) {
  const args = process.argv.slice(2);
  const metadata = {};
  args.forEach(arg => {
    const [k, v] = arg.split('=');
    if (k) metadata[k] = v;
  });
  console.log(getFooterString(metadata));
}

module.exports = { getFooterString, loadConfig, PRICING };
