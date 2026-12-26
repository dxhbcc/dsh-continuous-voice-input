// Assemble the browser module loaded by DSH's __ModuleLoader__.
//   src/speech-remote.generated.js  the shipped, generated speech Remote contribution
//   src/voice-ui.js                  the plugin UI and capture logic
// Output: client.js (committed beside the package manifest).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const remote = fs.readFileSync(path.join(root, 'src', 'speech-remote.generated.js'), 'utf8');
const body = fs.readFileSync(path.join(root, 'src', 'voice-ui.js'), 'utf8');

const source = [
  '/* Built by scripts/build.mjs from src/voice-ui.js and src/speech-remote.generated.js. Do not edit by hand. */',
  'window.__ModuleLoader__.load({',
  "  id: 'dsh-continuous-voice-input',",
  '  factory(require) {',
  "    'use strict';",
  "    const zod = require('zod');",
  '    const speechRemote = (() => {',
  remote,
  '    })();',
  body,
  '  },',
  '});',
  '',
].join('\n');

const output = path.join(root, 'client.js');
if (process.argv.includes('--check')) {
  const current = fs.existsSync(output) ? fs.readFileSync(output, 'utf8') : '';
  if (current !== source) {
    process.stderr.write('client.js is out of date. Run `npm run build` and commit the result.\n');
    process.exit(1);
  }
  process.stdout.write('client.js is up to date (' + Buffer.byteLength(source) + ' bytes)\n');
} else {
  fs.writeFileSync(output, source, 'utf8');
  process.stdout.write('client.js ' + Buffer.byteLength(source) + ' bytes\n');
}
