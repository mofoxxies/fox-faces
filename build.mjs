import { readFileSync, writeFileSync } from 'node:fs';
const manifest = JSON.parse(readFileSync('extension/manifest.json'));
const header = [
  '==UserScript==',
  '@name Fox Faces for X',
  '@namespace mofoxxies.local',
  '@author MoFoxxies',
  '@description Choose a private profile picture for each X handle.',
  '@version ' + manifest.version,
  ...manifest.content_scripts[0].matches.map(url => '@match ' + url),
  '@grant GM_getValue',
  '@grant GM_setValue',
  '@grant GM_deleteValue',
  '==/UserScript=='
].map(line => '// ' + line).join('\n');
writeFileSync('FoxFaces.user.js', header + '\n' + readFileSync('extension/faces.js','utf8'));
