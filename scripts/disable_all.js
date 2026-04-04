#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const configPath = path.join(__dirname, '../.footer-config.json');

function loadConfig() {
    if (!fs.existsSync(configPath)) {
        return {
            model: true,
            tokens: true,
            time: true,
            session: false,
            timezone: 'UTC',
            channels: ['*']
        };
    }
    return JSON.parse(fs.readFileSync(configPath, 'utf8'));
}

function disableAll() {
    const config = loadConfig();
    config.model = false;
    config.tokens = false;
    config.time = false;
    config.session = false;
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
    console.log('✅ All footer fields disabled: model, tokens, time, session');
}

disableAll();
