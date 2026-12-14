// Writes PROJECTS.md from src/data/projects.ts: run `npm run list`.
import { writeFileSync } from 'node:fs';
import { projects, longlist, toCheck, tr } from '../src/data/projects.ts';

const row = (c: string[]) => `| ${c.map(s => s.replace(/\|/g, '/')).join(' | ')} |`;
const out = [
  '# Project list',
  '',
  'Generated from `src/data/projects.ts` by `npm run list`. Edit the data file, not this one.',
  '',
  `## Live on the site (${projects.length})`,
  '',
  row(['Order', 'Tier', 'Title', 'Year']),
  row(['---', '---', '---', '---']),
  ...projects.map(p => row([String(p.order), p.tier + (p.cardOnly ? ' (card only, no page)' : ''), tr(p.title, 'en'), p.year || 'To confirm'])),
  '',
  `## Longlist, not published (${longlist.length})`,
  '',
  row(['Candidate slot', 'Title', 'Period', 'Organisation', 'Material', 'Found in']),
  row(['---', '---', '---', '---', '---', '---']),
  ...longlist.map(l => row([l.candidate, l.title, l.period, l.org, l.material, l.source])),
  '',
  '## To check',
  '',
  ...toCheck.map(t => `- ${t}`),
  '',
].join('\n');
writeFileSync('PROJECTS.md', out);
console.log(`PROJECTS.md: ${projects.length} live, ${longlist.length} longlist`);
