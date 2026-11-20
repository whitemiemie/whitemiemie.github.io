#!/usr/bin/env node
/**
 * 生活切片照片整理：npm run photos
 *
 * 把 asserts/life slices/ 里的原图挪进 _原图/（只留在本机，不上传），
 * 原位置换成网页版：长边最多 2000px、按方向转正、转成 sRGB、
 * 去掉所有元数据（包括 GPS 位置）。HEIC 会先转成 JPG。
 *
 * - 已经处理过的照片（长边 ≤ 2000 且没有元数据）会跳过，可以放心反复运行
 * - 有些照片存的时候就是横着的、又没有方向信息，在 rotate.json 里写上顺时针角度：
 *     { "photography/风景/DSC_0129 2.jpg": 90 }
 *   （路径相对于 asserts/life slices/，写原图的文件名）
 */
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';

const sharp = createRequire(import.meta.url)('sharp');

const ROOT = path.resolve('asserts/life slices');
const ARCHIVE = path.join(ROOT, '_原图');
const MAX = 2000;
const IMG = /\.(jpe?g|png|webp|heic|heif)$/i;
const rotateFile = path.join(ROOT, 'rotate.json');
const rotations = fs.existsSync(rotateFile) ? JSON.parse(fs.readFileSync(rotateFile, 'utf8')) : {};

const files = [];
const walk = (dir) => {
  for (const name of fs.readdirSync(dir)) {
    if (name.startsWith('_') || name.startsWith('.')) continue;
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (IMG.test(name)) files.push(p);
  }
};
walk(ROOT);

let done = 0;
for (const file of files) {
  const rel = path.relative(ROOT, file);
  const heic = /\.hei[cf]$/i.test(file);
  let meta = {};
  if (!heic) meta = await sharp(file).metadata();
  const long = Math.max(meta.width ?? 0, meta.height ?? 0);
  const needs = heic || long > MAX || meta.exif || meta.xmp || meta.iptc || (meta.orientation ?? 1) !== 1;
  if (!needs) continue;

  // 原图挪进 _原图/（同名已存在就加编号，绝不覆盖）
  let archived = path.join(ARCHIVE, rel);
  for (let n = 2; fs.existsSync(archived); n++) archived = path.join(ARCHIVE, rel.replace(/(\.[^.]+)$/, ` (${n})$1`));
  fs.mkdirSync(path.dirname(archived), { recursive: true });
  fs.renameSync(file, archived);

  let input = archived;
  if (heic) {
    input = path.join(os.tmpdir(), `photo-${process.pid}.jpg`);
    execFileSync('sips', ['-s', 'format', 'jpeg', archived, '--out', input], { stdio: 'ignore' });
  }

  // 先按 EXIF 转正，再按 rotate.json 额外旋转
  let buf = await sharp(input).rotate().toBuffer();
  const extra = rotations[rel];
  if (extra) buf = await sharp(buf).rotate(extra).toBuffer();

  const out = file.replace(/\.[^.]+$/, '.jpg');
  await sharp(buf)
    .resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true })
    .toColourspace('srgb')
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(out);
  done++;
  console.log(`  ✓ ${rel}${extra ? `（旋转 ${extra}°）` : ''}`);
}
console.log(`==> 处理了 ${done} 张照片；原图在 ${path.relative(process.cwd(), ARCHIVE)}/（不会上传）`);
