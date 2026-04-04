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

function enableFields(fields) {
    const config = loadConfig();
    fields.forEach(field => {
        if (config.hasOwnProperty(field)) {
            config[field] = true;
            console.log(`✅ Enabled: ${field}`);
        } else {
            console.log(`❌ Field '${field}' not found in config`);
        }
    });
    try {
        fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
        console.log('Config updated successfully.');
    } catch (e) {
        console.error('Error writing config:', e.message);
    }
}

// Parse arguments
const args = process.argv.slice(2);
if (args.length === 0) {
    console.log('Usage: node toggle_on.js [field1] [field2] ...');
    console.log('Example: node toggle_on.js model tokens');
    console.log('Example: node toggle_on.js time');
} else {
    enableFields(args);
}
