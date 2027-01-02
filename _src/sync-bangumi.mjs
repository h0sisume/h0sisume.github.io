// Explicit network operation. The normal site build and CI use only saved JSON.
import { mkdir, writeFile } from 'node:fs/promises';
import bangumi from '../assets/bangumi.js';

const directory = new URL('./bangumi/', import.meta.url);
const snapshots = new Map();
let bytes = 0;
for (const key of Object.keys(bangumi.feeds)) {
  const snapshot = await bangumi.read(key, {
    'User-Agent': 'h0sisume/PersonalWeb (https://github.com/h0sisume/h0sisume.github.io)',
  });
  const json = JSON.stringify(snapshot) + '\n';
  bytes += Buffer.byteLength(json);
  snapshots.set(key, json);
  console.log(key, snapshot.items.length, 'entries');
}
if (bytes >= 10_000_000) throw new Error('Bangumi snapshots must stay under 10 MB');
await mkdir(directory, { recursive: true });
for (const [key, json] of snapshots) await writeFile(new URL(key + '.json', directory), json);
console.log(bytes, 'bytes saved. Run node _src/build.mjs to update the pages.');
