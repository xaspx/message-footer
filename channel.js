#!/usr/bin/env node
const path = require('path');

// Execute the channel config script
const scriptPath = path.join(__dirname, 'scripts/channel_config.js');
require(scriptPath);
