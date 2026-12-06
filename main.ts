// Cutest cat photo contest entry — Node 22, standard library only.
//
// What this program does: it takes the entry.png shipped beside it in this
// repository, checks that the file really is a 1024x1024 PNG inside the
// 1 MiB cap, and writes an identical copy to the grader's output folder.
// The copy is read back, checked for byte length, and hashed again; if
// either check differs the run fails instead of submitting a corrupted image.
//
// The picture itself is a code-drawn cat illustration (see draw.py in the
// build notes and README.md). This file never draws, never fetches, never
// reads anything outside the repository.
//
// Local test run (the grader's /output is replaced by a local folder):
//   mkdir -p /tmp/cat-out && MAKEFUN_OUTPUT_DIR=/tmp/cat-out node main.ts

import { createHash } from 'node:crypto';
import * as fs from 'node:fs';
import { dirname, join } from 'node:path';
// fileURLToPath turns this module's URL into a path, so entry.png is found beside main.ts.
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1024 * 1024;
const EXPECTED_SIDE = 1024;

function die(message: string): never {
  console.error(`entry failed: ${message}`);
  process.exit(1);
}

function sha256Of(data: Buffer): string {
  return createHash('sha256').update(data).digest('hex');
}

// Read width and height out of the PNG IHDR chunk (bytes 16..24).
function pngSide(data: Buffer): [number, number] {
  if (data.length < 24) die('entry.png is too short to hold a PNG header');
  return [data.readUInt32BE(16), data.readUInt32BE(20)];
}

const repoDir = dirname(fileURLToPath(import.meta.url));
const shipped = join(repoDir, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.png');

const image = fs.readFileSync(shipped);
const magic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!magic.every((byte, i) => image[i] === byte)) {
  die('entry.png does not start with the PNG signature');
}
if (image.length > MAX_BYTES) {
  die(`entry.png is ${image.length} bytes, over the 1 MiB cap`);
}
const [width, height] = pngSide(image);
if (width !== EXPECTED_SIDE || height !== EXPECTED_SIDE) {
  die(`entry.png is ${width}x${height}, expected ${EXPECTED_SIDE}x${EXPECTED_SIDE}`);
}
const shippedHash = sha256Of(image);

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(dest, image);

const written = fs.readFileSync(dest);
if (written.length !== image.length) {
  die(`output is ${written.length} bytes, shipped file is ${image.length} bytes`);
}
const writtenHash = sha256Of(written);
if (writtenHash !== shippedHash) {
  die(`output hash ${writtenHash} does not match shipped hash ${shippedHash}`);
}
console.log(
  `wrote ${dest} (${width}x${height}, ${written.length} bytes, sha256 ${writtenHash}) — identical to the shipped entry.png`,
);
