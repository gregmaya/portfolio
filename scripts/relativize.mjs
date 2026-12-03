// Turns the absolute /portfolio/ asset paths of a preview build into
// relative ones, so the folder works from any host.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';

const root = process.argv[2];
const walk = d => readdirSync(d).flatMap(f => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

for (const file of walk(root)) {
  if (!/\.(html|css)$/.test(file)) continue;
  const prefix = relative(dirname(file), root) || '.';
  const out = readFileSync(file, 'utf8').replaceAll('/portfolio/', prefix + '/');
  writeFileSync(file, out);
}
console.log('relativized', root);
