#!/usr/bin/env node
// First-run step 3 (Claude Code on a computer): add kit parts to ~/.claude without damage.
// Rules: it never overwrites or deletes a file it did not make; it skips every name clash;
// it backs up CLAUDE.md before it adds one import line; it records each file it makes so --undo
// can remove exactly those. Default is a DRY RUN that changes nothing.
//   node scripts/install-code-parts.js                          dry run of the default parts (rules)
//   node scripts/install-code-parts.js --parts rules,skills,agents,commands,mods
//   node scripts/install-code-parts.js --parts rules --apply    do it
//   node scripts/install-code-parts.js --undo --apply           remove what the kit added
//   Add --home DIR to work on another folder (for a test).
//   Add --brief to hide SAME files and the mod hints.
//   Add --installed to check only parts already on this computer.
'use strict';
const fs = require('fs');
const path = require('path');
const { KIT, claudeHome, walk, sha } = require('./lib');

const args = process.argv.slice(2);
const opt = n => args.includes(n);
const val = n => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const HOME = val('--home') ? path.resolve(val('--home')) : claudeHome();
const APPLY = opt('--apply');
const BRIEF = opt('--brief');
const INSTALLED = opt('--installed');
const PARTS = (val('--parts') || 'rules').split(',').map(s => s.trim());
const DIST = path.join(KIT, 'dist');
const KITDIR = path.join(HOME, 'supers-claude-setup');
const RECORD = path.join(KITDIR, 'installed.json');
const IMPORT = '@supers-claude-setup/rules.md';
const HEADER = '# supers-claude-setup rules';
const BLOCK = `\n\n${HEADER}\n${IMPORT}\n`;
const today = new Date().toISOString().slice(0, 10);

const say = s => console.log((APPLY ? '' : '[dry run] ') + s);
const loadRecord = () => (fs.existsSync(RECORD) ? JSON.parse(fs.readFileSync(RECORD, 'utf8')) : { date: today, files: [], claudeMdBackup: null, importAdded: false });

function undo() {
  if (!fs.existsSync(RECORD)) return console.log('No kit install record in ' + KITDIR + '. Nothing to undo.');
  const rec = loadRecord();
  for (const f of rec.files) {
    if (!fs.existsSync(f.path)) continue;
    if (sha(f.path) !== f.sha) { console.log('KEEP (you changed it): ' + f.path); continue; }
    say('remove ' + f.path);
    if (APPLY) fs.rmSync(f.path);
  }
  const cm = path.join(HOME, 'CLAUDE.md');
  if (rec.importAdded && fs.existsSync(cm)) {
    const t = fs.readFileSync(cm, 'utf8');
    const out = t.includes(BLOCK) ? t.replace(BLOCK, '') : t.split(/\r?\n/).filter(l => l.trim() !== IMPORT && l.trim() !== HEADER).join('\n');
    say('remove the kit import line from ' + cm);
    if (APPLY) {
      if (!rec.claudeMdBackup && out.trim() === '') fs.rmSync(cm); else fs.writeFileSync(cm, out);
      if (rec.claudeMdBackup && fs.existsSync(rec.claudeMdBackup) && fs.readFileSync(rec.claudeMdBackup, 'utf8') === out) fs.rmSync(rec.claudeMdBackup);
    }
  }
  if (APPLY) { fs.rmSync(RECORD); for (const f of rec.files) pruneEmpty(path.dirname(f.path)); pruneEmpty(KITDIR); }
  console.log(APPLY ? 'Undo done.' : 'Dry run only. Add --apply to undo.');
}

function pruneEmpty(dir) {
  while (dir.startsWith(HOME) && dir !== HOME && fs.existsSync(dir) && fs.readdirSync(dir).length === 0) { fs.rmdirSync(dir); dir = path.dirname(dir); }
}

function install() {
  if (!fs.existsSync(DIST)) { console.log('No dist/ folder. Run: node scripts/personalize.js'); process.exit(1); }
  const rec = loadRecord();
  const made = [], skipped = [], absent = [];

  // Copy one file only if the target does not exist (or is a kit file that the user did not change).
  function put(src, dst) {
    const mine = rec.files.find(f => f.path === dst);
    if (fs.existsSync(dst)) {
      if (sha(src) === sha(dst)) return skipped.push(['SAME', dst]);
      if (!mine || sha(dst) !== mine.sha) return skipped.push(['CLASH', dst]);
    }
    say('add ' + dst);
    if (APPLY) { fs.mkdirSync(path.dirname(dst), { recursive: true }); fs.copyFileSync(src, dst); }
    made.push(dst);
  }
  // Copy a whole item (a skill folder or one .md file) only when no item with that name exists.
  function putItem(src, dst) {
    if (INSTALLED && !fs.existsSync(dst)) return absent.push(dst);
    if (fs.existsSync(dst) && !rec.files.some(f => f.path.startsWith(dst))) {
      const same = fs.statSync(src).isDirectory()
        ? walk(src).every(f => { const d = path.join(dst, path.relative(src, f)); return fs.existsSync(d) && sha(d) === sha(f); })
        : sha(src) === sha(dst);
      return skipped.push([same ? 'SAME' : 'CLASH', dst]);
    }
    if (fs.statSync(src).isDirectory()) for (const f of walk(src)) put(f, path.join(dst, path.relative(src, f)));
    else put(src, dst);
  }

  const rulesFile = path.join(KITDIR, 'rules.md');
  if (PARTS.includes('rules') && INSTALLED && !fs.existsSync(rulesFile)) absent.push(rulesFile);
  else if (PARTS.includes('rules')) {
    put(path.join(DIST, 'claude-code', 'rules.md'), path.join(KITDIR, 'rules.md'));
    const cm = path.join(HOME, 'CLAUDE.md');
    const has = fs.existsSync(cm) && fs.readFileSync(cm, 'utf8').includes(IMPORT);
    if (!has) {
      if (fs.existsSync(cm)) {
        const backup = path.join(KITDIR, `CLAUDE.md.backup-${today}`);
        say('back up ' + cm + ' to ' + backup);
        if (APPLY) { fs.mkdirSync(KITDIR, { recursive: true }); fs.copyFileSync(cm, backup); rec.claudeMdBackup = backup; }
      }
      say('add one import line at the end of ' + cm + ' (your text stays as it is)');
      if (APPLY) { fs.mkdirSync(HOME, { recursive: true }); fs.appendFileSync(cm, BLOCK); rec.importAdded = true; }
    }
  }
  const ECC = path.join(DIST, 'claude-code', 'ecc');
  if (PARTS.includes('skills')) for (const n of fs.readdirSync(path.join(ECC, 'skills'))) putItem(path.join(ECC, 'skills', n), path.join(HOME, 'skills', n));
  if (PARTS.includes('agents')) for (const n of fs.readdirSync(path.join(ECC, 'agents'))) putItem(path.join(ECC, 'agents', n), path.join(HOME, 'agents', n));
  if (PARTS.includes('commands')) for (const n of fs.readdirSync(path.join(ECC, 'commands'))) putItem(path.join(ECC, 'commands', n), path.join(HOME, 'commands', n));
  if (PARTS.includes('mods')) {
    const src = path.join(DIST, 'claude-code', 'mods');
    // One mod folder at a time, so --installed can skip whole mods.
    for (const n of fs.readdirSync(src)) {
      const s = path.join(src, n), d = path.join(KITDIR, 'mods', n);
      if (INSTALLED && !fs.existsSync(d)) { absent.push(d); continue; }
      for (const f of fs.statSync(s).isDirectory() ? walk(s) : [s]) put(f, path.join(d, path.relative(s, f)));
    }
  }

  if (APPLY) {
    for (const p of made) { const old = rec.files.findIndex(f => f.path === p); const entry = { path: p, sha: sha(p) }; if (old >= 0) rec.files[old] = entry; else rec.files.push(entry); }
    fs.mkdirSync(KITDIR, { recursive: true });
    fs.writeFileSync(RECORD, JSON.stringify(rec, null, 2));
  }
  console.log(`\n${APPLY ? 'Added' : 'Would add'}: ${made.length} files. Skipped: ${skipped.length}.${INSTALLED ? ` Not installed, left out: ${absent.length}.` : ''}`);
  if (!BRIEF) for (const p of absent) console.log('  NOT INSTALLED ' + p);
  for (const [why, p] of skipped) if (!(BRIEF && why === 'SAME')) console.log(`  ${why} ${p}${why === 'CLASH' ? '  (you have your own file with this name: kept, kit file not added)' : ''}`);
  if (PARTS.includes('mods') && !BRIEF) {
    const m = path.join(KITDIR, 'mods');
    console.log('\nMods need two more commands (Claude asks you first). In a terminal:');
    console.log(`  claude plugin marketplace add "${m}"`);
    const market = JSON.parse(fs.readFileSync(path.join(KIT, 'claude-code/mods/.claude-plugin/marketplace.json'), 'utf8'));
    for (const p of market.plugins) console.log(`  claude plugin install ${p.name}@kit-mods`);
    console.log('  (Already added the marketplace? Run claude plugin marketplace update kit-mods first.)');
  }
  if (!APPLY) console.log('\nDry run only. Nothing changed. Add --apply to do it.');
}

opt('--undo') ? undo() : install();
