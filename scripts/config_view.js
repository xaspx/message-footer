#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { getFooterString } = require('./format.js');

const configPath = path.join(__dirname, '../.footer-config.json');

function loadConfig() {
    if (!fs.existsSync(configPath)) {
        return { model: true, tokens: true, time: true, session: false, timezone: 'UTC' };
    }
    return JSON.parse(fs.readFileSync(configPath, 'utf8'));
}

function displayConfig() {
    const config = loadConfig();

    console.log('=== Message Footer Config ===');
    console.log('Current status:');
    console.log(`- Model: ${config.model ? '✅ Enabled' : '❌ Disabled'}`);
    console.log(`- Tokens: ${config.tokens ? '✅ Enabled' : '❌ Disabled'}`);
    console.log(`- Time: ${config.time ? '✅ Enabled' : '❌ Disabled'}`);
    console.log(`- Session: ${config.session ? '✅ Enabled' : '❌ Disabled'}`);
    const channels = config.channels || ['*'];
    const channelStr = channels.includes('*') ? 'All Channels (*)' : channels.join(', ');
    console.log(`- Channels: ${channelStr}`);
    console.log();
    console.log('========================================');
    console.log(' FOOTER PREVIEW ');
    console.log('========================================');
    
    // Generate preview with actual session data
    // Try to get the actual session ID and model from sessions.json
    let actualSessionId = undefined;
    let actualModel = 'unknown'; // Default fallback
    try {
        const sessionsPath = '/root/.openclaw/agents/main/sessions/sessions.json';
        if (fs.existsSync(sessionsPath)) {
            const sessionsData = JSON.parse(fs.readFileSync(sessionsPath, 'utf8'));
            // Get the first active session key
            const sessionKeys = Object.keys(sessionsData);
            if (sessionKeys.length > 0) {
                const firstSessionKey = sessionKeys[0];
                // Remove 'agent:main:' prefix
                actualSessionId = firstSessionKey.replace('agent:main:', '');
                // Get model from session data - try multiple possible paths
                const sessionData = sessionsData[firstSessionKey];
                if (sessionData) {
                    // Try different nested paths where model might be stored
                    if (sessionData.model) {
                        actualModel = sessionData.model;
                    } else if (sessionData.systemPromptReport && sessionData.systemPromptReport.model) {
                        actualModel = sessionData.systemPromptReport.model;
                    } else if (sessionData.status && sessionData.status.model) {
                        actualModel = sessionData.status.model;
                    }
                }
            }
        }
    } catch (e) {
        // Fallback to sample data if unable to get session ID
        actualSessionId = 'sample-session';
        actualModel = 'unknown';
    }
    
    // For preview purposes, use a channel that matches the configured channels
    const previewChannel = channels.includes('*') ? 'telegram' : (channels[0] || 'whatsapp');
    
    const preview = getFooterString({
        model_name: actualModel,
        tokens_in: '50k',
        tokens_out: '1k',
        session_id: config.session ? actualSessionId : undefined,
        channel: previewChannel
    });
    
    console.log(preview || '[Footer disabled]');
    console.log('========================================');
    console.log();
    console.log('How to change:');
    console.log('Type /message-footer toggle [field] to toggle field status.');
    console.log('Example: /message-footer toggle session to enable/disable session info.');
    console.log('Type /message-footer channel [channel1] [channel2] ... to set active channels.');
    console.log('Example: /message-footer channel whatsapp to show footer only on WhatsApp.');
    console.log('Example: /message-footer channel * to enable on all channels.');
    console.log();
    console.log('Quick actions:');
    console.log('Type /message-footer toggle-on [field1] [field2] ... to enable specific fields.');
    console.log('Type /message-footer toggle-off [field1] [field2] ... to disable specific fields.');
    console.log('Example: /message-footer toggle-on model tokens to enable model and tokens only.');
    console.log('Example: /message-footer toggle-off time session to disable time and session only.');
}

displayConfig();
