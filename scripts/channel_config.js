#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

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
    console.log(`✅ Channels set to: ${channels.join(', ')}`);
    console.log('Footer will appear on these channels only.');
}

// Parse arguments
const args = process.argv.slice(2);

// Handle wildcard expansion - if multiple args include files, treat first as 'all'
if (args.length > 1 && args.some(arg => arg.includes('.') && !arg.startsWith('-'))) {
    // Likely shell wildcard expansion, reset to all channels
    args.splice(0, args.length, '*');
}

if (args.length === 0) {
    console.log('Usage: node channel_config.js [channel1] [channel2] ...');
    console.log('Examples:');
    console.log('  node channel_config.js whatsapp');
    console.log('  node channel_config.js whatsapp telegram');
    console.log('  node channel_config.js *  (all channels)');
    console.log();
    
    // Show current channels
    const config = loadConfig();
    const channels = config.channels || ['*'];
    const channelStr = channels.includes('*') ? 'All Channels (*)' : channels.join(', ');
    console.log(`Current channels: ${channelStr}`);
} else {
    setChannels(args);
    
    // Show updated config
    console.log();
    execSync('node ' + path.join(__dirname, 'config_view.js'), { stdio: 'inherit' });
}
