import { readFile } from "node:fs/promises";

const source = await readFile("src/js/home-language.ts", "utf8");
const start = source.indexOf("const phrases:");
const end = source.indexOf("const normalise", start);
if (start < 0 || end < 0) throw new Error("Translation catalogue boundaries could not be found.");

const catalogue = source.slice(start, end);
const keys = new Set();
const errors = [];
let entries = 0;

for (const line of catalogue.split("\n")) {
  const match = line.match(/^\s{4}"([^"]+)": T\((.*)\),?$/);
  if (!match) continue;
  const [, key, values] = match;
  entries += 1;
  if (keys.has(key)) errors.push(`Duplicate translation key: ${key}`);
  keys.add(key);
  const translations = values.match(/"(?:\\.|[^"\\])*"/g) ?? [];
  if (translations.length !== 6) {
    errors.push(`Expected six translations for "${key}", found ${translations.length}`);
  }
}

const publicPages = [
  "index.html", "about.html", "clients.html", "collection.html",
  "gallery.html", "photographers.html",
];
const accountPages = [
  "login.html", "register.html", "reset-password.html",
  "photographer/dashboard.html", "agent/dashboard.html", "admin/dashboard.html",
];

for (const page of publicPages) {
  const html = await readFile(page, "utf8");
  if (!html.includes('/assets/js/home-language.js')) errors.push(`${page}: shared language script missing`);
  if (!html.includes('id="home-language"')) errors.push(`${page}: language picker missing`);
}
for (const page of accountPages) {
  const html = await readFile(page, "utf8");
  if (!html.includes('/assets/js/home-language.js')) errors.push(`${page}: shared language script missing`);
  if (!html.includes('class="auth-actions"') && !html.includes('class="dashboard-actions"')) {
    errors.push(`${page}: no host available for shared language picker`);
  }
}

if (!source.includes('const textTargets = "body :is(')) {
  errors.push("Shared translator does not cover all page sections.");
}
for (const key of [
  "Your workspace", "Photographer", "Agent", "Administrator",
  "List my display name and profile photo on the Visora website",
  "AVAILABLE BALANCE", "Request a withdrawal", "Review submissions",
  "WELCOME BACK", "OUR PHOTOGRAPHERS", "Light & shadow"
]) {
  if (!keys.has(key)) errors.push(`Missing required workspace translation: "${key}"`);
}

if (!source.includes('const languages = ["ja", "ko", "zh", "vi", "de", "es"]')) {
  errors.push("Supported language list changed unexpectedly.");
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`i18n structure check passed: ${entries} translation keys, 6 translated languages, 12 pages wired.`);
}
