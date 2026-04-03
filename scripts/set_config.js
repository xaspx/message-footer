#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const CONFIG_FILE = path.join(__dirname, '..', '.footer-config.json');

const defaultConfig = {
  model: true,
  tokens: true,
  time: true,
  session: true,
  timezone: 'UTC'
};

function setConfig(newConfig = {}) {
  let currentConfig = defaultConfig;
  if (fs.existsSync(CONFIG_FILE)) {
    try {
      currentConfig = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
    } catch (e) {
      console.error('Error reading config file:', e.message);
    }
  }

  const updatedConfig = { ...currentConfig, ...newConfig };
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(updatedConfig, null, 2));
  console.log('Footer configuration updated:', updatedConfig);
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const newConfig = {};
  args.forEach(arg => {
    const [key, value] = arg.split('=');
    if (key === 'model' || key === 'tokens' || key === 'time' || key === 'session') {
      newConfig[key] = value === 'true';
    } else if (key === 'timezone') {
      newConfig[key] = value;
    }
  });
  setConfig(newConfig);
}

module.exports = { setConfig };
