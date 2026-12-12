#!/usr/bin/env node
// Checks the headline numbers on My Claude Home against their sources. Read only: it changes nothing.
//   node home-page/check-home-numbers.js [path/to/index.html] [path/to/skills-manifest.json]
// Checks:
//   1. Each project's percent and bar width match its own "X of Y tasks" title.
//   2. The footer's project count matches the project rows on the page.
//   3. If you give a synced skills manifest (JSON with a "skills" list; entries with isOwn: true are yours),
//      the footer's account skill count matches it. Without one, this check is skipped.
// Exit code 1 when a number does not match.
'use strict';
const fs = require('fs');
const path = require('path');

const htmlPath = process.argv[2] || path.join(__dirname, 'index.html');
const manifestPath = process.argv[3];
const html = fs.readFileSync(htmlPath, 'utf8');
const problems = [];
const rows = [];

// 1. Each project percent matches its "X of Y tasks" title.
const pctRe = /style="width:(\d+)%"[^]*?title="(\d+) of (\d+) tasks">(\d+)%/g;
let m, n = 0;
while ((m = pctRe.exec(html))) {
  n++;
  const [, width, done, total, shown] = m.map(Number);
  const want = Math.round((done / total) * 100);
  const ok = want === shown && want === width;
  rows.push([`project ${n} percent`, `${shown}% (bar ${width}%)`, `${done} of ${total} = ${want}%`, ok]);
  if (!ok) problems.push(`project ${n}: shows ${shown}%, bar ${width}%, tasks give ${want}%`);
}

// 2 and 3. Footer counts.
const foot = html.match(/(\d+) projects and (\d+) account skills/);
if (!foot) {
  problems.push('footer line "N projects and M account skills" not found');
} else {
  const fProj = Number(foot[1]);
  const fSkills = Number(foot[2]);
  const projRows = (html.match(/class="pct" title="\d+ of \d+ tasks"/g) || []).length +
                   (html.match(/No tasks yet/g) || []).length;
  rows.push(['footer projects', fProj, `${projRows} project rows on the page`, fProj === projRows]);
  if (fProj !== projRows) problems.push(`footer says ${fProj} projects, page has ${projRows} project rows`);
  if (manifestPath && fs.existsSync(manifestPath)) {
    const man = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    const own = (man.skills || []).filter(s => s.isOwn).length;
    rows.push(['footer account skills', fSkills, `${own} own skills in the manifest`, fSkills === own]);
    if (fSkills !== own) problems.push(`footer says ${fSkills} account skills, manifest has ${own}`);
  } else {
    rows.push(['footer account skills', fSkills, 'no manifest given (not checked)', null]);
  }
}

console.log('My Claude Home: headline number check');
for (const [what, page, source, ok] of rows) {
  console.log(`${ok === null ? 'SKIP' : ok ? 'OK  ' : 'FAIL'}  ${what}: page ${page} | source ${source}`);
}
if (problems.length) {
  console.log(`\nSTOP: ${problems.length} headline number(s) do not match:`);
  problems.forEach(p => console.log(' - ' + p));
  process.exit(1);
}
console.log('\nPASS: every headline number matches its source.');
