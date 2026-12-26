#!/usr/bin/env node
// Screenshot a post HTML file to a 1080x1080 PNG with an installed browser.
// Usage: node render.mjs post.html post.png   (set BROWSER=/path to override)
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const [input, output] = process.argv.slice(2);
if (!input || !output) {
  console.error("Usage: node render.mjs <post.html> <post.png>");
  process.exit(1);
}
const url = pathToFileURL(path.resolve(input)).href;
const out = path.resolve(output);

const candidates = [
  process.env.BROWSER,
  "google-chrome", "google-chrome-stable", "chromium", "chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "firefox",
].filter(Boolean);

rmSync(out, { force: true });
for (const browser of candidates) {
  const firefox = /firefox/i.test(path.basename(browser));
  // A throwaway profile next to the output: snap Firefox cannot read /tmp.
  const profile = mkdtempSync(path.join(path.dirname(out), "profile-"));
  const args = firefox
    ? ["--headless", "--no-remote", "--profile", profile, "--window-size=1080,1080", "--screenshot", out, url]
    : ["--headless=new", `--user-data-dir=${profile}`, "--hide-scrollbars", "--force-device-scale-factor=1",
       "--window-size=1080,1080", `--screenshot=${out}`, url];
  const run = spawnSync(browser, args, { stdio: "ignore", timeout: 60000 });
  rmSync(profile, { recursive: true, force: true });
  if (!run.error && existsSync(out)) {
    console.log(out);
    process.exit(0);
  }
}
console.error("No browser could render the post. Install Chrome, Chromium or Firefox, or set BROWSER.");
process.exit(1);
