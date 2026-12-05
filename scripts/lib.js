// Shared helpers for the supers-claude-setup scripts. Plain Node 18+, no packages.
'use strict';
const fs = require('fs');
const path = require('path');
const os = require('os');
const zlib = require('zlib');

const KIT = path.resolve(__dirname, '..');
const EMPTY = '(not set up yet: skip this step and tell the user)';

function claudeHome() {
  return process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude');
}

function readConfig() {
  const file = path.join(KIT, 'kit.config.json');
  if (!fs.existsSync(file)) return null;
  const cfg = JSON.parse(fs.readFileSync(file, 'utf8'));
  delete cfg._help;
  return cfg;
}

// Your own rules file wins over the kit's. Git ignores it.
function rulesSource() {
  const mine = path.join(KIT, 'my-rules.md');
  return fs.existsSync(mine) ? mine : path.join(KIT, 'setup', 'rules.md');
}

// Rule text for each TAG_SCOPE choice; empty means "claims".
const TAG_SCOPES = {
  claims: 'Tag or label only claims and conclusions that could be wrong. Do not tag reports of actions with visible results, such as "I deleted the folder" or "the tests passed".',
  all: 'Tag or label every claim and conclusion, including reports of actions.',
};

function fill(text, cfg) {
  const today = new Date().toISOString().slice(0, 10);
  return text.replace(/\{\{([A-Z_]+)\}\}/g, (m, key) => {
    if (key === 'TODAY') return today;
    if (key === 'TAG_SCOPE') return TAG_SCOPES[String((cfg && cfg[key]) || '').trim().toLowerCase()] || TAG_SCOPES.claims;
    const v = cfg && typeof cfg[key] === 'string' ? cfg[key].trim() : '';
    return v || EMPTY;
  });
}

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

function sha(file) {
  return require('crypto').createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0, 16);
}

// Minimal ZIP writer (deflate). Enough for skill uploads; no packages needed.
function crc32(buf) {
  if (zlib.crc32) return zlib.crc32(buf) >>> 0;
  let c, crc = 0xFFFFFFFF;
  for (let n = 0; n < buf.length; n++) {
    c = (crc ^ buf[n]) & 0xFF;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function writeZip(zipFile, entries) {
  // entries: [{ name: 'skill/SKILL.md', data: Buffer }]
  const parts = []; const central = []; let offset = 0;
  const d = new Date();
  const dosDate = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  const dosTime = (d.getHours() << 11) | (d.getMinutes() << 5) | Math.floor(d.getSeconds() / 2);
  for (const { name, data } of entries) {
    const nameBuf = Buffer.from(name.split(path.sep).join('/'), 'utf8');
    const comp = zlib.deflateRawSync(data);
    const crc = crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(20, 4); local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(8, 8); local.writeUInt16LE(dosTime, 10); local.writeUInt16LE(dosDate, 12); local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(comp.length, 18); local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26); local.writeUInt16LE(0, 28);
    parts.push(local, nameBuf, comp);
    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0); cen.writeUInt16LE(20, 4); cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(0x0800, 8); cen.writeUInt16LE(8, 10); cen.writeUInt16LE(dosTime, 12); cen.writeUInt16LE(dosDate, 14);
    cen.writeUInt32LE(crc, 16); cen.writeUInt32LE(comp.length, 20); cen.writeUInt32LE(data.length, 24);
    cen.writeUInt16LE(nameBuf.length, 28); cen.writeUInt32LE(offset, 42);
    central.push(cen, nameBuf);
    offset += 30 + nameBuf.length + comp.length;
  }
  const cenBuf = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(cenBuf.length, 12); end.writeUInt32LE(offset, 16);
  fs.mkdirSync(path.dirname(zipFile), { recursive: true });
  fs.writeFileSync(zipFile, Buffer.concat([...parts, cenBuf, end]));
}


// Personal-detail patterns, shared by privacy-scan.js and export-diff.js.
const PRIVACY_GENERIC = [
  [/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, 'email address'],
  [/claude\.ai\/(code\/)?artifact\/[A-Za-z0-9-]{10,}/g, 'link to a private Claude page'],
  [/[A-Za-z]:\\+Users\\+(?!<|%|\{|USERNAME|you|name)[A-Za-z0-9._-]+/g, 'Windows home path with a user name'],
  [/\/(home|Users)\/(?!user\b|<|\{|you\b|name\b|runner\b)[a-z0-9._-]+/g, 'home path with a user name'],
];
const PRIVACY_ALLOW = [/email\.com/, /^-@/, /noreply@/, /@anthropic\.com/, /example\.(com|org)/, /@path/, /@supers-claude-setup/, /git@github\.com/, /@types\//, /@[a-z-]+\/[a-z-]+/];
function readWords(file) {
  return file && fs.existsSync(file) ? fs.readFileSync(file, 'utf8').split(/\r?\n/).map(s => s.trim()).filter(Boolean) : [];
}
// Returns [{line, why, match}] for each possible personal detail in the text.
function privacyHits(text, words) {
  const res = [...PRIVACY_GENERIC, ...words.map(w => [new RegExp('\\b' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'gi'), 'private word "' + w + '"'])];
  const out = [];
  text.split(/\r?\n/).forEach((line, i) => {
    for (const [re, why] of res) for (const m of line.matchAll(re)) if (!PRIVACY_ALLOW.some(a => a.test(m[0]))) out.push({ line: i + 1, why, match: m[0] });
  });
  return out;
}

module.exports = { privacyHits, readWords, KIT, EMPTY, claudeHome, readConfig, rulesSource, fill, walk, sha, writeZip };
