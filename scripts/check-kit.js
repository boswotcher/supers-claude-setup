#!/usr/bin/env node
// Checks the kit itself before a commit. It changes nothing (it rebuilds docs/catalog.md to compare, then puts the old file back). Exit code 1 on any FAIL.
//   node scripts/check-kit.js
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { KIT, walk } = require('./lib');

const results = [];
const check = (name, ok, detail = '') => results.push({ name, ok, detail });
const rel = f => path.relative(KIT, f).split(path.sep).join('/');
const files = walk(KIT).filter(f => !/(^|\/)(\.git|dist|node_modules)\//.test(rel(f) + '/'));
const read = f => fs.readFileSync(f, 'utf8');

// 1. Skills: SKILL.md with name + description, name = folder name.
const groups = ['core', 'borrowed', 'ecc'];
const count = {}; const bad = [];
for (const g of groups) {
  const dir = path.join(KIT, 'skills', g);
  const names = fs.readdirSync(dir);
  count[g] = names.length;
  for (const n of names) {
    const p = path.join(dir, n, 'SKILL.md');
    if (!fs.existsSync(p)) { bad.push(n + ' (no SKILL.md)'); continue; }
    const t = read(p);
    const nm = (t.match(/^name:\s*"?([^"\r\n]+)"?\s*$/m) || [])[1];
    if (nm !== n) bad.push(`${n} (name: ${nm})`);
    if (!/^description:\s*\S/m.test(t)) bad.push(n + ' (no description)');
  }
}
check('Each skill has SKILL.md with a matching name and a description', !bad.length, bad.join(', '));
// 1b. Each slash-command copy in .claude/skills matches its skill in skills/core.
const cmdDir = path.join(KIT, '.claude/skills');
const cmds = fs.existsSync(cmdDir) ? fs.readdirSync(cmdDir) : [];
const offCopy = cmds.filter(n => { const a = path.join(KIT, 'skills/core', n, 'SKILL.md'), b = path.join(cmdDir, n, 'SKILL.md'); return !fs.existsSync(a) || !fs.existsSync(b) || read(a) !== read(b); });
check('Each .claude/skills copy matches skills/core', !offCopy.length, 'copy skills/core/<name>/SKILL.md to .claude/skills/<name>/ for: ' + offCopy.join(', '));
const total = count.core + count.borrowed + count.ecc;

// 2. Borrowed parts keep a license.
const noLic = [];
for (const g of ['borrowed', 'ecc']) for (const n of fs.readdirSync(path.join(KIT, 'skills', g))) if (!fs.readdirSync(path.join(KIT, 'skills', g, n)).some(f => /^licen[cs]e/i.test(f))) noLic.push(n);
for (const m of ['blast-radius', 'replay-theater']) if (!fs.existsSync(path.join(KIT, 'claude-code/mods', m, 'LICENSE'))) noLic.push(m);
if (!fs.existsSync(path.join(KIT, 'claude-code/ecc/LICENSE'))) noLic.push('claude-code/ecc');
check('Each borrowed part has a LICENSE file', !noLic.length, noLic.join(', '));

// 3. Every placeholder is in kit.config.example.json.
const keys = new Set(Object.keys(JSON.parse(read(path.join(KIT, 'kit.config.example.json')))));
const unknown = new Set();
for (const f of files) {
  if (!/\.(md|txt|json|js|ts|html|py)$/.test(f) || rel(f).startsWith('scripts/')) continue;
  for (const m of read(f).matchAll(/\{\{([A-Z_]+)\}\}/g)) if (m[1] !== 'TODAY' && !keys.has(m[1])) unknown.add(m[1] + ' in ' + rel(f));
}
check('Every {{PLACEHOLDER}} is in kit.config.example.json', !unknown.size, [...unknown].join(', '));

// 4. Built files are up to date: docs/catalog.md and examples/preferences.txt.
const builtFiles = ['docs/catalog.md', 'examples/preferences.txt'].map(f => path.join(KIT, f));
const before = builtFiles.map(f => (fs.existsSync(f) ? read(f) : ''));
let buildErr = '';
try { execFileSync(process.execPath, [path.join(KIT, 'scripts/build-docs.js')], { encoding: 'utf8' }); } catch (e) { buildErr = 'ERROR ' + e.message; }
const stale = builtFiles.filter((f, i) => !fs.existsSync(f) || read(f) !== before[i]).map(rel);
builtFiles.forEach((f, i) => { if (before[i]) fs.writeFileSync(f, before[i]); });
check('docs/catalog.md and examples/preferences.txt are up to date', !buildErr && !stale.length, buildErr || 'run node scripts/build-docs.js (stale: ' + stale.join(', ') + ')');

// 5. README counts match the files.
const readme = read(path.join(KIT, 'README.md'));
const cc = d => fs.readdirSync(path.join(KIT, 'claude-code/ecc', d)).length;
const want = [[`${total} skills`, true], [`${count.core} made for this setup`, true], [`borrowed/\` (${count.borrowed})`, true], [`ecc/\` (${count.ecc})`, true], [`${cc('skills')} coding skills, ${cc('agents')} agents, ${cc('commands')} commands`, true]];
const missing = want.filter(([s]) => !readme.includes(s)).map(([s]) => s);
check('README counts match the files', !missing.length, 'not found: ' + missing.join(' | '));

// 6. Relative links and images in Markdown resolve.
const broken = [];
for (const f of files.filter(f => f.endsWith('.md') && !rel(f).startsWith('skills/') && !rel(f).startsWith('claude-code/ecc/'))) {
  for (const m of read(f).matchAll(/\]\(([^)#\s]+)(#[^)]*)?\)/g)) {
    const target = m[1];
    if (/^(https?:|mailto:)/.test(target)) continue;
    if (!fs.existsSync(path.resolve(path.dirname(f), target))) broken.push(`${rel(f)} -> ${target}`);
  }
}
check('Relative links and images resolve', !broken.length, broken.join(', '));

// 7. No file over 5 MB; personal files not present in the tree git would commit.
const big = files.filter(f => fs.statSync(f).size > 5 * 1024 * 1024).map(rel);
check('No file over 5 MB', !big.length, big.join(', '));
let tracked = [];
try { tracked = execFileSync('git', ['-C', KIT, 'ls-files', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' }).split('\n'); } catch { /* not a git folder */ }
const leak = tracked.filter(t => /^(kit\.config\.json|my-rules\.md|privacy-words\.txt|dist\/)/.test(t) || (/^second-brain\/notes\//.test(t) && !/(example-note|about-me)\.md$/.test(t)));
check('Personal files are ignored by git', !leak.length, leak.join(', '));

let fail = 0;
for (const r of results) { if (!r.ok) fail++; console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok || !r.detail ? '' : '\n      ' + r.detail}`); }
console.log(fail ? `\n${fail} check(s) failed.` : `\nAll ${results.length} checks passed.`);
process.exit(fail ? 1 : 0);
