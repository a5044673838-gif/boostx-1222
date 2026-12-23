// boostx-1222 parcel courier
// Ferries the verified four-post manifest into the output tray, untouched byte for byte.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const hereWeLive = dirname(fileURLToPath(import.meta.url));
const manifestSpot = join(hereWeLive, "POSTS.json");
const dropTray = "/output";
const landedParcel = join(dropTray, "POSTS.json");

const ACCOUNT_PREFIX = "https://x.com/ibx1112599/status/";
const EXPECTED_CARGO = 4;

function bailComplaining(grumble: string): never {
  throw new Error(`parcel refused: ${grumble}`);
}

function inspectCargo(rawManifest: string): string[] {
  let decoded: unknown;
  try {
    decoded = JSON.parse(rawManifest);
  } catch (parseOops) {
    bailComplaining(`manifest is not readable JSON (${String(parseOops)})`);
  }
  const cargo = (decoded as { posts?: unknown }).posts;
  if (!Array.isArray(cargo)) {
    bailComplaining("manifest lacks a posts list");
  }
  if (cargo.length !== EXPECTED_CARGO) {
    bailComplaining(`expected ${EXPECTED_CARGO} posts aboard, counted ${cargo.length}`);
  }
  const seenTags = new Set<string>();
  for (const [slot, entry] of cargo.entries()) {
    if (typeof entry !== "string" || !entry.startsWith(ACCOUNT_PREFIX)) {
      bailComplaining(`slot ${slot} is not an ibx1112599 status link: ${String(entry)}`);
    }
    const tagDigits = entry.slice(ACCOUNT_PREFIX.length);
    if (!/^\d+$/.test(tagDigits)) {
      bailComplaining(`slot ${slot} has a non-numeric status id: ${entry}`);
    }
    if (seenTags.has(entry)) {
      bailComplaining(`duplicate parcel tag spotted: ${entry}`);
    }
    seenTags.add(entry);
  }
  return cargo as string[];
}

function runTheRoute(): void {
  const manifestBytes = readFileSync(manifestSpot, "utf8");
  const verifiedPosts = inspectCargo(manifestBytes);
  mkdirSync(dropTray, { recursive: true });
  copyFileSync(manifestSpot, landedParcel);
  const receiptTags = verifiedPosts
    .map((link) => `#${link.slice(ACCOUNT_PREFIX.length)}`)
    .join(" ");
  console.log(
    `[courier] ${verifiedPosts.length} verified posts ferried intact -> ${landedParcel}`,
  );
  console.log(`[courier] receipt tags aboard: ${receiptTags}`);
}

runTheRoute();
