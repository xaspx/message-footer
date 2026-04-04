#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const configPath = path.join(__dirname, '../.footer-config.json');

function loadConfig() {
    if (!fs.existsSync(configPath)) {
        return {
            model: true,
            tokens: true,
            time: false,
            session: false,
            timezone: 'UTC',
            channels: ['*']
        };
    }
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    if (!config.channels) {
        config.channels = ['*'];
    }
    return config;
}

function setChannels(channels) {
    const config = loadConfig();
    config.channels = channels;
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
    console.log(`Channels set to: ${channels.join(', ')}`);
}

// Parse arguments
const args = process.argv.slice(2);
if (args.length === 0) {
    console.log('Usage: node set_channels.js [channel1] [channel2] ...');
    console.log('Examples:');
    console.log('  node set_channels.js whatsapp');
    console.log('  node set_channels.js whatsapp telegram');
    console.log('  node set_channels.js *  (all channels)');
} else {
    setChannels(args);
}
