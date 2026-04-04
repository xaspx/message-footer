#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const CONFIG_FILE = path.join(__dirname, '..', '.footer-config.json');

const PRICING = {
  // Xiaomi MiMo models (free tier)
  'xiaomi/mimo-v2-flash': { input: 0, output: 0 },
  'xiaomi/mimo-v2-flash-pro': { input: 0, output: 0 },
  'xiaomi/mimo-v2-pro': { input: 0, output: 0 },
  'xiaomi/mimo-v2-omni': { input: 0, output: 0 },
  
  // GLM models (Z.AI pricing)
  'zai/glm-5.1': { input: 1.2/1000000, output: 4.0/1000000 },
  'zai/glm-5': { input: 1.0/1000000, output: 3.2/1000000 },
  'zai/glm-5-turbo': { input: 1.2/1000000, output: 4.0/1000000 },
  'zai/glm-4.7': { input: 0.6/1000000, output: 2.2/1000000 },
  'zai/glm-4.7-flash': { input: 0.07/1000000, output: 0.4/1000000 },
  'zai/glm-4.5': { input: 0.6/1000000, output: 2.2/1000000 },
  'zai/glm-4.5-air': { input: 0.2/1000000, output: 1.1/1000000 },
  'zai/glm-4.5-flash': { input: 0, output: 0 },
  
  // OpenAI GPT models
  'openai/gpt-5.4': { input: 2.5/1000000, output: 15/1000000 },
  'openai/gpt-5.4-mini': { input: 0.15/1000000, output: 0.6/1000000 },
  'openai/gpt-5.4-nano': { input: 0.2/1000000, output: 1.25/1000000 },
  'openai/gpt-5.4-pro': { input: 30/1000000, output: 180/1000000 },
  'openai/gpt-5.3': { input: 1.75/1000000, output: 14/1000000 },
  'openai/gpt-5.3-codex': { input: 1.75/1000000, output: 14/1000000 },
  'openai/gpt-5.2': { input: 1.75/1000000, output: 14/1000000 },
  'openai/gpt-5-mini': { input: 0.25/1000000, output: 2/1000000 },
  'openai/gpt-5-nano': { input: 0.05/1000000, output: 0.4/1000000 },
  'openai/gpt-4o': { input: 2.5/1000000, output: 10/1000000 },
  'openai/gpt-4o-mini': { input: 0.15/1000000, output: 0.6/1000000 },
  'openai/gpt-4.1': { input: 2/1000000, output: 8/1000000 },
  'openai/gpt-4.1-mini': { input: 0.4/1000000, output: 1.6/1000000 },
  'openai/gpt-4.1-nano': { input: 0.1/1000000, output: 0.4/1000000 },
  'openai/o1': { input: 15/1000000, output: 60/1000000 },
  'openai/o1-mini': { input: 1.1/1000000, output: 4.4/1000000 },
  'openai/o3': { input: 2/1000000, output: 8/1000000 },
  'openai/o3-mini': { input: 1.1/1000000, output: 4.4/1000000 },
  'openai/o4-mini': { input: 1.1/1000000, output: 4.4/1000000 },
  
  // Google Gemini models
  'google/gemini-3.1-pro': { input: 2/1000000, output: 12/1000000 },
  'google/gemini-3-pro-preview': { input: 2/1000000, output: 12/1000000 },
  'google/gemini-3-flash-preview': { input: 0.5/1000000, output: 3/1000000 },
  'google/gemini-3.1-flash-lite': { input: 0.25/1000000, output: 1.5/1000000 },
  'google/gemini-2.5-pro': { input: 1.25/1000000, output: 10/1000000 },
  'google/gemini-2.5-flash': { input: 0.3/1000000, output: 2.5/1000000 },
  'google/gemini-2.5-flash-lite': { input: 0.1/1000000, output: 0.4/1000000 },
  
  // Anthropic Claude models
  'anthropic/claude-sonnet-4.6': { input: 3/1000000, output: 15/1000000 },
  'anthropic/claude-opus-4.6': { input: 5/1000000, output: 25/1000000 },
  'anthropic/claude-haiku-4.5': { input: 1/1000000, output: 5/1000000 },
  
  // xAI Grok models
  'xai/grok-3': { input: 3/1000000, output: 15/1000000 },
  'xai/grok-3-mini': { input: 0.3/1000000, output: 0.5/1000000 },
  'xai/grok-4-fast-reasoning': { input: 0.2/1000000, output: 0.5/1000000 },
  'xai/grok-4-fast-non-reasoning': { input: 0.2/1000000, output: 0.5/1000000 },
  'xai/grok-4-0709': { input: 3/1000000, output: 15/1000000 },
  'xai/grok-2-vision': { input: 2/1000000, output: 10/1000000 },
  
  // DeepSeek models
  'deepseek/deepseek-chat': { input: 0.28/1000000, output: 0.42/1000000 },
  'deepseek/deepseek-reasoner': { input: 0.28/1000000, output: 0.42/1000000 },
  
  // Moonshot Kimi models
  'moonshot/kimi-k2.5': { input: 0.6/1000000, output: 3/1000000 },
  
  // MiniMax models
  'minimax/minimax-m2.7': { input: 0.3/1000000, output: 1.2/1000000 },
  'minimax/minimax-m2.5': { input: 0.3/1000000, output: 1.2/1000000 },
  
  // Default fallback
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

  const { model_name, tokens_in, tokens_out, session_id, channel } = metadata;
  
  // Check channel filter
  const channels = config.channels || ['*'];
  if (!channels.includes('*') && !channels.includes(channel)) {
    return ''; // Channel not in allowed list, no footer
  }
  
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
