import { readFile } from "node:fs/promises";

const file = new URL("../src/version/v70/android/arm64/port-status.json", import.meta.url);
const status = JSON.parse(await readFile(file, "utf8"));

const errors = [];
if (status.gameVersion !== 70) errors.push("gameVersion must be 70");
if (status.platform !== "android") errors.push("platform must be android");
if (status.architecture !== "arm64") errors.push("architecture must be arm64");
if (status.verified !== true) errors.push("v70 offsets are not marked as verified");
if (typeof status.buildFingerprint !== "string" || !status.buildFingerprint.trim()) {
  errors.push("buildFingerprint is missing");
}

const offsets = status.offsets ?? {};
for (const key of status.requiredOffsets ?? []) {
  const value = offsets[key];
  const valid = typeof value === "number"
    ? Number.isSafeInteger(value) && value > 0
    : typeof value === "string" && /^(0x)?[0-9a-f]+$/i.test(value) && parseInt(value.replace(/^0x/i, ""), 16) > 0;
  if (!valid) errors.push(`missing or invalid offset: ${key}`);
}

if (errors.length) {
  console.error("Ruby & Rey v70 Android arm64 is NOT ready:");
  for (const error of errors) console.error(` - ${error}`);
  process.exitCode = 1;
} else {
  console.log("Ruby & Rey v70 Android arm64 metadata passed readiness checks.");
}
