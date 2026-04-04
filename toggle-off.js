#!/usr/bin/env node
const path = require('path');

// Execute disable_fields.js script with arguments
const scriptPath = path.join(__dirname, 'scripts/disable_fields.js');
require(scriptPath);
