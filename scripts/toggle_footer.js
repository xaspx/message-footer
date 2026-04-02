#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const configPath = path.join(__dirname, '../.footer-config.json');

function loadConfig() {
    if (!fs.existsSync(configPath)) {
        return { model: true, tokens: true, time: true, session: false };
    }
    return JSON.parse(fs.readFileSync(configPath, 'utf8'));
}

const config = loadConfig();
const args = process.argv.slice(2);

args.forEach(arg => {
    if (config.hasOwnProperty(arg)) {
        config[arg] = !config[arg];
        console.log(`Toggled ${arg} to ${config[arg]}`);
    }
});

fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
console.log("Config updated.");
