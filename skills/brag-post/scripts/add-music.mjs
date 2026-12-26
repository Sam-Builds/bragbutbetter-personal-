#!/usr/bin/env node
// Turn a post image and a music file into a short video.
// Usage: node add-music.mjs post.png music.mp3 post.mp4 [seconds=10] [start=0]
import { spawnSync } from "node:child_process";

const [image, music, output, seconds = "10", start = "0"] = process.argv.slice(2);
const length = Number(seconds);
if (!output || !(length > 0) || !(Number(start) >= 0)) {
  console.error("Usage: node add-music.mjs <post.png> <music> <post.mp4> [seconds] [start]");
  process.exit(1);
}
const fade = Math.min(1, length / 4);
const run = spawnSync("ffmpeg", [
  "-loglevel", "error", "-y",
  "-loop", "1", "-framerate", "30", "-i", image,
  // Loop the music so a short track still fills the video.
  "-stream_loop", "-1", "-ss", start, "-i", music,
  "-map", "0:v", "-map", "1:a",
  "-c:v", "libx264", "-tune", "stillimage", "-pix_fmt", "yuv420p",
  "-af", `afade=t=out:st=${length - fade}:d=${fade}`,
  "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
  "-t", String(length), "-movflags", "+faststart", output,
], { stdio: "inherit" });
if (run.error) console.error("ffmpeg is needed to add music: " + run.error.message);
process.exit(run.status ?? 1);
