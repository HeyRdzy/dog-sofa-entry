// The Sofa Exploded Itself: fluff wig, paw on chest
//
// One-image entry for the make.fun bounty "Dog Pretending It Never
// Touched the Sofa Cushion". The committed entry.png (JPEG bytes,
// 1024x1024, under 1 MiB -- both allowed by the gate) shows a golden
// retriever sitting proudly upright amid an exploded teal sofa
// cushion: white fluff wig, fluff beard, huge fake-innocent eyes
// glancing sideways, one paw pressed to its chest in a who-me
// gesture. This program validates the image bytes and copies them
// verbatim to <output>/entry.png, so every run is byte-identical.

import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576; // gate cap: at most 1 MiB
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

// A whole JPEG starts with the SOI marker FF D8 and ends with the
// EOI marker FF D9. Checking both ends catches a truncated copy,
// which the gate would refuse as not a whole image.
function checkJpegFrame(bytes: Buffer): void {
  if (bytes.length === 0) {
    throw new Error("entry.png is empty");
  }
  if (bytes.length > MAX_BYTES) {
    throw new Error(
      `entry.png is ${bytes.length} bytes, over the ${MAX_BYTES}-byte gate cap`,
    );
  }
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) {
    throw new Error("entry.png does not start with the JPEG SOI marker");
  }
  const last = bytes.length - 1;
  if (bytes[last - 1] !== 0xff || bytes[last] !== 0xd9) {
    throw new Error("entry.png does not end with the JPEG EOI marker");
  }
}

// Walk the JPEG segment headers until a Start-Of-Frame segment
// (C0/C1/C2) reports the pixel dimensions, and hold them to the
// 1024x1024 square the gate requires.
function checkJpegDimensions(bytes: Buffer): void {
  let offset = 2; // skip the SOI marker checked above
  while (offset + 9 < bytes.length) {
    if (bytes[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = bytes[offset + 1];
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      const height = bytes.readUInt16BE(offset + 5);
      const width = bytes.readUInt16BE(offset + 7);
      if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
        throw new Error(
          `entry.png is ${width}x${height}, gate requires ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`,
        );
      }
      return;
    }
    // Standalone markers (SOI/EOI/RSTn) carry no length field.
    if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) {
      offset += 2;
      continue;
    }
    const segmentLength = bytes.readUInt16BE(offset + 2);
    if (segmentLength < 2) {
      throw new Error("entry.png has a corrupt JPEG segment length");
    }
    offset += 2 + segmentLength;
  }
  throw new Error("entry.png has no JPEG Start-Of-Frame segment");
}

async function main(): Promise<void> {
  const here = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(here, "entry.png");
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const destinationPath = join(outputDir, "entry.png");

  const bytes = await readFile(sourcePath);
  checkJpegFrame(bytes);
  checkJpegDimensions(bytes);

  await mkdir(outputDir, { recursive: true });
  await writeFile(destinationPath, bytes);

  // Read the written file back and prove it is byte-identical to the
  // committed image: same length, same sha256, and it still passes
  // the frame and dimension guards. A silent short write would
  // otherwise reach the gate as a truncated, invalid image.
  const written = await readFile(destinationPath);
  checkJpegFrame(written);
  checkJpegDimensions(written);
  const sourceHash = createHash("sha256").update(bytes).digest("hex");
  const writtenHash = createHash("sha256").update(written).digest("hex");
  if (written.length !== bytes.length || writtenHash !== sourceHash) {
    throw new Error(
      `read-back mismatch: wrote ${bytes.length} bytes (sha256 ${sourceHash}), ` +
        `read ${written.length} bytes (sha256 ${writtenHash})`,
    );
  }
  console.log(
    `wrote ${destinationPath}: ${written.length} bytes, ` +
      `${EXPECTED_WIDTH}x${EXPECTED_HEIGHT} JPEG, sha256 ${writtenHash}`,
  );
}

await main();
