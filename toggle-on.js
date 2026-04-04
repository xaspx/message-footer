#!/usr/bin/env node
const path = require('path');

// Execute enable_fields.js script with arguments
const scriptPath = path.join(__dirname, 'scripts/enable_fields.js');
require(scriptPath);
