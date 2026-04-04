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

function disableFields(fields) {
    const config = loadConfig();
    fields.forEach(field => {
        if (config.hasOwnProperty(field)) {
            config[field] = false;
            console.log(`❌ Disabled: ${field}`);
        }
    });
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
}

// Parse arguments
const args = process.argv.slice(2);
if (args.length === 0) {
    console.log('Usage: node toggle_off.js [field1] [field2] ...');
    console.log('Example: node toggle_off.js model tokens');
    console.log('Example: node toggle_off.js time session');
} else {
    disableFields(args);
}
