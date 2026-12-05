#!/usr/bin/env node
// Setup status: what you have, what is missing, and the next step for each part.
// READ ONLY: it changes nothing and sends nothing anywhere.
//   node scripts/setup-status.js              (checks ~/.claude; on Windows %USERPROFILE%\.claude)
//   node scripts/setup-status.js --home DIR   (check another folder, for example a test copy)
//   node scripts/setup-status.js --json       (machine-readable result, for the kit-setup skill)
// Parts that live only in your Claude account (preferences, routines) cannot be seen from a
// computer: they show as ASK, and the kit-setup skill asks you about them.
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { KIT, claudeHome, sha, readConfig, rulesSource } = require('./lib');

const args = process.argv.slice(2);
const HOME = args.includes('--home') ? path.resolve(args[args.indexOf('--home') + 1]) : claudeHome();
const asJson = args.includes('--json');
const exists = p => fs.existsSync(p);
const mtime = p => (exists(p) ? fs.statSync(p).mtimeMs : 0);

let scan;
try {
  scan = JSON.parse(execFileSync(process.execPath, [path.join(__dirname, 'scan-setup.js'), '--home', HOME, '--json'], { encoding: 'utf8' }));
} catch (e) { console.log('The scan failed: ' + e.message); process.exit(1); }

const cfg = readConfig();
const set = k => !!(cfg && String(cfg[k] || '').trim());
const items = (kind) => scan.items.filter(i => i.kind.startsWith(kind));
const have = list => list.filter(i => i.status !== 'NEW').length;
const DIST = path.join(KIT, 'dist');

// Each step: id, place, part, status (DONE | PARTIAL | MISSING | ASK | OPTIONAL), detail, next step.
const steps = [];
const add = (id, place, part, status, detail, next) => steps.push({ id, place, part, status, detail, next });

// 1. Personal values
if (!cfg) add(1, 'Kit', 'Personal values (kit.config.json)', 'MISSING', 'No kit.config.json yet', 'Copy kit.config.example.json to kit.config.json; the kit-setup skill fills it with you');
else {
  const basics = ['TIMEZONE', 'ABOUT_ME', 'GOALS', 'CURRENT_PROJECTS'].filter(k => !set(k));
  add(1, 'Kit', 'Personal values (kit.config.json)', basics.length ? 'PARTIAL' : 'DONE', basics.length ? 'Empty: ' + basics.join(', ') : 'Basics filled', basics.length ? 'Fill the empty values or say "skip"' : '');
}
// 2. Personal copy built and fresh
const newestSource = Math.max(mtime(path.join(KIT, 'kit.config.json')), mtime(rulesSource()), mtime(path.join(KIT, 'setup/code-rules.md')));
if (!exists(DIST)) add(2, 'Kit', 'Personal copy (dist/)', 'MISSING', 'Not built', 'node scripts/personalize.js');
else add(2, 'Kit', 'Personal copy (dist/)', mtime(path.join(DIST, 'preferences.txt')) >= newestSource ? 'DONE' : 'PARTIAL', mtime(path.join(DIST, 'preferences.txt')) >= newestSource ? 'Built and up to date' : 'Older than your rules or values', mtime(path.join(DIST, 'preferences.txt')) >= newestSource ? '' : 'node scripts/personalize.js');
// 3. Rules in claude.ai preferences (cannot be seen from here)
add(3, 'Chat, Project, Cowork', 'Rules in claude.ai preferences', 'ASK', 'Cannot be seen from a computer', 'Paste dist/preferences.txt at Settings > General; the skill asks you to confirm');
// 4. Rules in Claude Code
const rulesFile = path.join(HOME, 'supers-claude-setup', 'rules.md');
if (!scan.claudeMd || !scan.claudeMd.hasKitImport) add(4, 'Claude Code', 'Rules in ~/.claude/CLAUDE.md', 'MISSING', scan.claudeMd ? 'Your CLAUDE.md has no kit import line' : 'No CLAUDE.md', 'node scripts/install-code-parts.js --parts rules (dry run), then add --apply');
else if (exists(path.join(DIST, 'claude-code/rules.md')) && exists(rulesFile) && sha(rulesFile) !== sha(path.join(DIST, 'claude-code/rules.md'))) add(4, 'Claude Code', 'Rules in ~/.claude/CLAUDE.md', 'PARTIAL', 'Installed rules differ from your newest build', 'node scripts/install-code-parts.js --parts rules --apply');
else add(4, 'Claude Code', 'Rules in ~/.claude/CLAUDE.md', 'DONE', 'Import line present', '');
// 5. Account skills
const acct = items('account skill');
const synced = scan.syncedSkills.length > 0;
const nA = have(acct);
add(5, 'All places', `Account skills (${acct.length})`, nA === acct.length ? 'DONE' : nA ? 'PARTIAL' : synced ? 'MISSING' : 'ASK',
  synced || nA ? `${nA} of ${acct.length} present` : 'No skills synced from claude.ai seen here (older Claude Code, API-key sign-in, or none uploaded)',
  nA === acct.length ? '' : 'Upload the zips you chose from dist/skill-zips/ at Customize > Skills');
// 6-8. Claude Code parts
for (const [id, kind, label] of [[6, 'code skill', 'Coding skills'], [7, 'agent', 'Coding agents'], [8, 'command', 'Coding commands']]) {
  const l = items(kind); const n = have(l); const clash = l.filter(i => i.status === 'CLASH').length;
  add(id, 'Claude Code', `${label} (${l.length})`, n === l.length ? 'DONE' : n ? 'PARTIAL' : 'OPTIONAL', `${n} of ${l.length} present${clash ? `, ${clash} name clash (yours kept)` : ''}`, n === l.length ? '' : `node scripts/install-code-parts.js --parts ${kind === 'code skill' ? 'skills' : kind + 's'} (dry run), then add --apply`);
}
// 9. Mods
const mods = items('mod'); const nM = have(mods);
add(9, 'Claude Code', `Mods (${mods.length})`, nM === mods.length ? 'DONE' : nM ? 'PARTIAL' : 'OPTIONAL', `${nM} of ${mods.length} installed`, nM === mods.length ? '' : 'node scripts/install-code-parts.js --parts mods (dry run), then add --apply and run the claude plugin commands it prints');
// 10. Global Memory doc
add(10, 'All places', 'Global Memory doc', set('MEMORY_DOC_URL') ? 'DONE' : 'MISSING', set('MEMORY_DOC_URL') ? 'Link set' : 'No link in kit.config.json', set('MEMORY_DOC_URL') ? '' : 'Make it from dist/memory-doc-template.md, then set MEMORY_DOC_URL');
// 11. Second brain
const brainKeys = ['BRAIN_PROJECT', 'BRAIN_FOLDER'].filter(set).length;
add(11, 'Project + computer', 'Second brain and sync', brainKeys === 2 ? 'DONE' : brainKeys ? 'PARTIAL' : 'OPTIONAL', brainKeys === 2 ? 'Folder set' : 'Not set up', brainKeys === 2 ? '' : 'docs/places.md, "Second brain"');
// 12. Routines
add(12, 'Project', 'Routines (weekly check, monthly scout)', 'ASK', 'Scheduled tasks cannot be seen from a computer', 'setup/routines.md; each one needs your yes');

const score = steps.filter(s => s.status === 'DONE').length;
const result = { scanned: HOME, date: new Date().toISOString().slice(0, 10), done: score, of: steps.length, steps };
if (asJson) { console.log(JSON.stringify(result, null, 2)); process.exit(0); }

const mark = { DONE: '[x]', PARTIAL: '[~]', MISSING: '[ ]', ASK: '[?]', OPTIONAL: '[-]' };
console.log(`Setup status for ${HOME}`);
console.log(`Done: ${score} of ${steps.length} steps.\n`);
for (const s of steps) {
  console.log(`${mark[s.status]} ${String(s.id).padStart(2)}. ${s.part}  (${s.place}): ${s.status}. ${s.detail}`);
  if (s.next) console.log(`        next: ${s.next}`);
}
console.log('\n[x] done  [~] partly done  [ ] missing  [?] ask the user  [-] optional');
const nextStep = steps.find(s => s.status === 'MISSING' || s.status === 'PARTIAL');
console.log(nextStep ? `\nNext step: ${nextStep.id}. ${nextStep.part}: ${nextStep.next}` : '\nEvery step that can be seen from here is done. Confirm the [?] steps.');
