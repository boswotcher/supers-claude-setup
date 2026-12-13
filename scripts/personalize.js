#!/usr/bin/env node
// Builds your personal copy of the kit in dist/ from kit.config.json.
// It reads only this folder and writes only dist/. It changes nothing in your Claude setup.
//   node scripts/personalize.js
'use strict';
const fs = require('fs');
const path = require('path');
const { KIT, readConfig, rulesSource, fill, walk, writeZip } = require('./lib');

const TEXT = /\.(md|txt|json|js|mjs|ts|html|py|yaml|yml|sh|ps1)$/i;
const cfg = readConfig();
if (!cfg) {
  console.log('No kit.config.json. Copy kit.config.example.json to kit.config.json and fill it in first.');
  process.exit(1);
}
const DIST = path.join(KIT, 'dist');
fs.rmSync(DIST, { recursive: true, force: true });

function copyFilled(srcDir, dstDir) {
  for (const f of walk(srcDir)) {
    const rel = path.relative(srcDir, f);
    const out = path.join(dstDir, rel);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    if (TEXT.test(f)) fs.writeFileSync(out, fill(fs.readFileSync(f, 'utf8'), cfg));
    else fs.copyFileSync(f, out);
  }
}

// 1. Rules: one source (my-rules.md if you have it, else setup/rules.md), two outputs.
const rulesFile = rulesSource();
const rules = fill(fs.readFileSync(rulesFile, 'utf8'), cfg);
const codeRules = fs.readFileSync(path.join(KIT, 'setup/code-rules.md'), 'utf8');
fs.mkdirSync(path.join(DIST, 'claude-code'), { recursive: true });
fs.writeFileSync(path.join(DIST, 'preferences.txt'), rules);
fs.writeFileSync(path.join(DIST, 'claude-code', 'rules.md'), rules.trimEnd() + '\n\n' + codeRules);

// 2. Other text that carries your links.
for (const f of ['memory-doc-template.md', 'routines.md']) {
  fs.writeFileSync(path.join(DIST, f), fill(fs.readFileSync(path.join(KIT, 'setup', f), 'utf8'), cfg));
}
copyFilled(path.join(KIT, 'second-brain'), path.join(DIST, 'second-brain'));
require('child_process').execFileSync(process.execPath, [path.join(DIST, 'second-brain', 'brain.js'), 'reindex'], { stdio: 'ignore' });
copyFilled(path.join(KIT, 'sync'), path.join(DIST, 'sync'));
copyFilled(path.join(KIT, 'home-page'), path.join(DIST, 'home-page'));
copyFilled(path.join(KIT, 'claude-code/mods'), path.join(DIST, 'claude-code/mods'));
copyFilled(path.join(KIT, 'claude-code/ecc'), path.join(DIST, 'claude-code/ecc'));

// 3. Skills: filled copies plus one upload zip per skill.
let zips = 0;
for (const group of ['core', 'borrowed', 'ecc']) {
  const gdir = path.join(KIT, 'skills', group);
  if (!fs.existsSync(gdir)) continue;
  for (const name of fs.readdirSync(gdir)) {
    const src = path.join(gdir, name);
    const dst = path.join(DIST, 'skills', group, name);
    copyFilled(src, dst);
    const entries = walk(dst).map(f => ({ name: path.join(name, path.relative(dst, f)), data: fs.readFileSync(f) }));
    writeZip(path.join(DIST, 'skill-zips', group, name + '.zip'), entries);
    zips++;
  }
}

// 4. Report what is still empty.
const empty = Object.keys(cfg).filter(k => !String(cfg[k] || '').trim());
fs.writeFileSync(path.join(DIST, 'MISSING.txt'), empty.length
  ? 'These values are empty. Steps that need them will be skipped:\n' + empty.map(k => '- ' + k).join('\n') + '\n'
  : 'All values are set.\n');
console.log(`dist/ built: preferences.txt, claude-code/rules.md, ${zips} skill zips.`);
console.log(`Rules from: ${path.relative(KIT, rulesFile)}`);
console.log(empty.length ? `Empty values (steps that need them are skipped): ${empty.join(', ')}` : 'All values are set.');
