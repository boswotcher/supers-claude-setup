#!/usr/bin/env node
// First-run step 1: look at the Claude Code setup on this computer and compare it with the kit.
// READ ONLY: it changes nothing and sends nothing anywhere.
//   node scripts/scan-setup.js            (scans ~/.claude, on Windows %USERPROFILE%\.claude)
//   node scripts/scan-setup.js --home DIR (scan another folder, for example a test copy)
//   node scripts/scan-setup.js --json     (machine-readable result)
'use strict';
const fs = require('fs');
const path = require('path');
const { KIT, claudeHome, walk, sha } = require('./lib');

const args = process.argv.slice(2);
const HOME = args.includes('--home') ? path.resolve(args[args.indexOf('--home') + 1]) : claudeHome();
const asJson = args.includes('--json');

const exists = p => fs.existsSync(p);
const dirs = p => exists(p) ? fs.readdirSync(p, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name) : [];
const files = (p, ext) => exists(p) ? fs.readdirSync(p).filter(n => n.endsWith(ext)) : [];

function folderHash(dir) {
  return walk(dir).map(f => path.relative(dir, f) + ':' + sha(f)).sort().join('|');
}

// Account skills the Claude desktop app synced (Windows).
// Layout: Claude-Data/<profile>/rpm/<id>/<id>/plugin_*/skills/<name>.
function desktopSkills() {
  const base = process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Claude-Data');
  const out = [];
  if (!base) return out;
  for (const profile of dirs(base)) {
    const rpm = path.join(base, profile, 'rpm');
    for (const a of dirs(rpm)) for (const b of dirs(path.join(rpm, a))) {
      for (const p of dirs(path.join(rpm, a, b)).filter(n => n.startsWith('plugin_'))) {
        out.push(...dirs(path.join(rpm, a, b, p, 'skills')));
      }
    }
  }
  return [...new Set(out)];
}

// Compare a kit folder of items with the same kind of items in the user's setup.
function compare(kind, kitDir, userDir, isDir) {
  const kitItems = isDir ? dirs(kitDir) : files(kitDir, '.md');
  return kitItems.map(name => {
    const k = path.join(kitDir, name), u = path.join(userDir, name);
    if (!exists(u)) return { kind, name, status: 'NEW' };
    const same = isDir ? folderHash(k) === folderHash(u) : sha(k) === sha(u);
    return { kind, name, status: same ? 'SAME' : 'CLASH' };
  });
}

const result = { scanned: HOME, found: exists(HOME), claudeMd: null, rules: [], localSkills: [], syncedSkills: [], plugins: [], hooks: 0, kitRecord: null, items: [] };

if (result.found) {
  const cm = path.join(HOME, 'CLAUDE.md');
  if (exists(cm)) {
    const t = fs.readFileSync(cm, 'utf8');
    result.claudeMd = { bytes: t.length, hasKitImport: t.includes('supers-claude-setup/rules.md') };
  }
  result.rules = files(path.join(HOME, 'rules'), '.md');
  result.localSkills = dirs(path.join(HOME, 'skills')).filter(n => n !== 'synced');
  for (const acct of dirs(path.join(HOME, 'skills', 'synced'))) result.syncedSkills.push(...dirs(path.join(HOME, 'skills', 'synced', acct)));
  if (HOME === path.resolve(claudeHome())) result.syncedSkills.push(...desktopSkills());
  for (const f of ['installed_plugins.json', 'known_marketplaces.json']) {
    const p = path.join(HOME, 'plugins', f);
    if (exists(p)) { try { const j = JSON.parse(fs.readFileSync(p, 'utf8')); result.plugins.push(...Object.keys(j.plugins || j)); } catch { result.plugins.push(f + ' (unreadable)'); } }
  }
  const st = path.join(HOME, 'settings.json');
  if (exists(st)) { try { const h = JSON.parse(fs.readFileSync(st, 'utf8')).hooks || {}; result.hooks = Object.keys(h).length; } catch { result.hooks = -1; } }
  const rec = path.join(HOME, 'supers-claude-setup', 'installed.json');
  if (exists(rec)) result.kitRecord = JSON.parse(fs.readFileSync(rec, 'utf8'));
}

const ECC = path.join(KIT, 'claude-code', 'ecc');
result.items.push(
  ...compare('code skill', path.join(ECC, 'skills'), path.join(HOME, 'skills'), true),
  ...compare('agent', path.join(ECC, 'agents'), path.join(HOME, 'agents'), false),
  ...compare('command', path.join(ECC, 'commands'), path.join(HOME, 'commands'), false),
);
// Account skills: present if synced from claude.ai or installed locally.
for (const group of ['core', 'borrowed', 'ecc']) {
  for (const name of dirs(path.join(KIT, 'skills', group))) {
    const have = result.syncedSkills.includes(name) || result.localSkills.includes(name);
    result.items.push({ kind: 'account skill (' + group + ')', name, status: have ? 'PRESENT' : 'NEW' });
  }
}
const mods = dirs(path.join(KIT, 'claude-code', 'mods')).filter(n => !n.startsWith('.'));
for (const m of mods) result.items.push({ kind: 'mod', name: m, status: result.plugins.some(p => p.includes(m)) ? 'PRESENT' : 'NEW' });

if (asJson) { console.log(JSON.stringify(result, null, 2)); process.exit(0); }

const count = s => result.items.filter(i => i.status === s).length;
console.log(`Scanned: ${HOME} ${result.found ? '' : '(not found: Claude Code has not run here yet)'}`);
console.log(`CLAUDE.md: ${result.claudeMd ? result.claudeMd.bytes + ' characters, kit rules ' + (result.claudeMd.hasKitImport ? 'already imported' : 'not imported') : 'none'}`);
console.log(`Rules files: ${result.rules.length}   Local skills: ${result.localSkills.length}   Skills synced from claude.ai: ${result.syncedSkills.length}`);
console.log(`Plugins: ${result.plugins.length ? result.plugins.join(', ') : 'none'}   Hook events in settings.json: ${result.hooks}`);
console.log(`Kit install record: ${result.kitRecord ? result.kitRecord.files.length + ' files from ' + result.kitRecord.date : 'none'}`);
console.log(`\nKit items: NEW ${count('NEW')}, SAME ${count('SAME')}, PRESENT ${count('PRESENT')}, CLASH ${count('CLASH')}`);
for (const i of result.items.filter(i => i.status === 'CLASH')) console.log(`  CLASH ${i.kind}: ${i.name} (you have a different file with this name; the installer will skip it)`);
console.log('\nNEW = not in your setup. SAME = identical. PRESENT = you have one with this name. CLASH = same name, different content.');
