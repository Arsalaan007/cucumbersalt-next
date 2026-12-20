// Usage: node scripts/optimize-videos.mjs <dir-containing videos/720p and videos/480p>
// For every film in assets-src/films.json: remux with faststart (index at front), poster frame (WebP), 4s silent preview clip.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRCDIR = path.resolve(process.argv[2] || '.');
const PUB = path.join(ROOT, 'public', 'videos');
const films = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets-src', 'films.json'), 'utf8'));
const run = (cmd, args) => execFileSync(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'] }).toString();
const slug = (s) => s.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const out = [];
for (const f of films) {
  const base = path.basename(f.file720);
  const id = slug(base);
  const in720 = path.join(SRCDIR, f.file720), in480 = path.join(SRCDIR, f.file480);
  const name = id + '.mp4';
  // 1) faststart remux (no re-encode)
  for (const [inp, dir] of [[in720, '720p'], [in480, '480p']]) {
    run('ffmpeg', ['-y', '-v', 'error', '-i', inp, '-c', 'copy', '-movflags', '+faststart', path.join(PUB, dir, name)]);
  }
  const probe = JSON.parse(run('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration', '-of', 'json', in480]));
  const dur = parseFloat(probe.format.duration) || 10;
  const w = probe.streams[0].width, h = probe.streams[0].height;
  const t = Math.min(2, dur * 0.2);
  // 2) poster (800w WebP)
  const tmpJpg = path.join(PUB, 'poster', id + '.tmp.jpg');
  run('ffmpeg', ['-y', '-v', 'error', '-ss', String(t), '-i', in720, '-frames:v', '1', '-vf', 'scale=800:-2', '-q:v', '3', tmpJpg]);
  run('ffmpeg', ['-y', '-v', 'error', '-i', tmpJpg, '-c:v', 'libwebp', '-quality', '72', path.join(PUB, 'poster', id + '.webp')]);
  fs.unlinkSync(tmpJpg);
  // 3) preview clip: up to 4s, 426px wide, silent, small
  run('ffmpeg', ['-y', '-v', 'error', '-ss', String(t), '-t', '4', '-i', in480, '-an', '-vf', 'scale=426:-2', '-c:v', 'libx264', '-crf', '33', '-preset', 'slow', '-profile:v', 'main', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(PUB, 'preview', name)]);
  out.push({ id, title: f.title, cat: f.cat, w, h, dur: Math.round(dur) });
  console.log('✓', id);
}
fs.writeFileSync(path.join(ROOT, 'src', 'data', 'films.json'), JSON.stringify(out));
console.log('films:', out.length);
