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

function generatePreview(cfg) {
    let parts = [];
    if (cfg.model) parts.push("Model: Gemini-3-Flash");
    if (cfg.tokens) parts.push("Tokens: 50k/1k");
    if (cfg.time) parts.push("06:05 WIB");
    if (cfg.session) parts.push("Session: main-wa");
    return "[" + parts.join(" | ") + "]";
}

console.log("=== Message Footer Config ===");
console.log("Status saat ini:");
console.log(`- Model:   ${config.model ? "✅ Aktif" : "❌ Mati"}`);
console.log(`- Tokens:  ${config.tokens ? "✅ Aktif" : "❌ Mati"}`);
console.log(`- Time:    ${config.time ? "✅ Aktif" : "❌ Mati"}`);
console.log(`- Session: ${config.session ? "✅ Aktif" : "❌ Mati"}`);

console.log("\n========================================");
console.log("             FOOTER PREVIEW             ");
console.log("========================================");
console.log(generatePreview(config));
console.log("========================================\n");

console.log("\nCara mengubah:");
console.log("Ketik '/message-footer toggle [field]' untuk ubah status.");
console.log("Contoh: '/message-footer toggle session' untuk mengaktifkan/mematikan info sesi.");
