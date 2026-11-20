#!/usr/bin/env node
/**
 * 把 Obsidian 里的个人笔记整理成「可以公开」的版本。
 *   用法：node scripts/sanitize-note.mjs <源文件> <目标文件>
 *
 * 自动去掉：
 *   - frontmatter 里的 source（笔记库内部路径）
 *   - 标题含「薄弱点 / 和我自己的连接 / 复习记录 / 复习计划 / 口述」的整节
 *   - Obsidian 注释 %% … %%（想留在自己笔记里、不想公开的话可以写在注释里）
 *   - ⏳ 待确认标记、「已核对」这类整理过程里的备注
 *   - 提到「薄弱点」的句子
 *
 * 去不干净的个人语气（「你 10 月问过…」之类）会在终端里列出来，公开前要人工看一遍。
 */
import { readFileSync, writeFileSync } from 'node:fs';

const [src, dest] = process.argv.slice(2);
if (!src || !dest) {
  console.error('用法：node scripts/sanitize-note.mjs <源文件> <目标文件>');
  process.exit(1);
}

const PRIVATE_HEADING = /薄弱点|我自己的连接|和我自己|复习记录|复习计划|口述|私人/;
const PERSONAL_HINT =
  /你\s*\d|你(说|问|口述|当时|的回答|以前)|口述|\d{1,2}\s?月|\b\d{1,2}\/\d{1,2}\b|我建议|我还没|我当时|核对|⏳|薄弱/;

let lines = readFileSync(src, 'utf8').replace(/\r\n/g, '\n').split('\n');

// 1. frontmatter：去掉 source（以及它下面缩进的列表）
if (lines[0] === '---') {
  const end = lines.indexOf('---', 1);
  const fm = lines.slice(1, end);
  const kept = [];
  for (let i = 0; i < fm.length; i++) {
    if (/^source\s*:/.test(fm[i])) {
      while (i + 1 < fm.length && /^\s+/.test(fm[i + 1])) i++;
      continue;
    }
    kept.push(fm[i]);
  }
  lines = ['---', ...kept, ...lines.slice(end)];
}

// 2. 去掉私人小节、注释和整理过程的标记（代码块里的不动）
const out = [];
let fence = false;
let skipLevel = 0; // >0 表示正在跳过一个私人小节，值为该小节标题的级别
let inComment = false;
for (let line of lines) {
  if (/^\s*(```|~~~)/.test(line)) fence = !fence;
  const heading = !fence && line.match(/^(#{1,6})\s+(.*)$/);

  if (heading) {
    const level = heading[1].length;
    if (skipLevel && level <= skipLevel) skipLevel = 0;
    if (!skipLevel && level >= 2 && PRIVATE_HEADING.test(heading[2])) {
      skipLevel = level;
      continue;
    }
  }
  if (skipLevel) continue;

  if (!fence) {
    // %% 注释 %%，可以跨行
    let result = '';
    let rest = line;
    while (rest.length) {
      const i = rest.indexOf('%%');
      if (i === -1) {
        if (!inComment) result += rest;
        break;
      }
      if (!inComment) result += rest.slice(0, i);
      inComment = !inComment;
      rest = rest.slice(i + 2);
    }
    if (inComment && !result.trim()) continue;
    if (result !== line && !result.trim()) continue;
    line = result;

    // 解释 ⏳ 标记的那行说明（「标了 ⏳ 的等复习时再确认」）整行去掉
    if (/^\s*>.*⏳/.test(line)) continue;

    line = line
      .replace(/⏳\s*/g, '')
      .replace(/\s*[（(]已核对[)）]/g, '')
      .replace(/，已核对/g, '')
      .replace(/[^。>\n]*薄弱点[^。\n]*。/g, '')
      .replace(/^(#{2,6}\s+)自测题\s*$/, '$1练习题');
  }
  out.push(line);
}

// 3. 合并多余的空行
const text = out
  .join('\n')
  .replace(/\n{3,}/g, '\n\n')
  .replace(/\n---\n\n---\n/g, '\n---\n');

writeFileSync(dest, text.trimEnd() + '\n');

// 4. 列出可能还带个人语气的行，提醒人工检查
const warnings = [];
let inFence = false;
text.split('\n').forEach((l, i) => {
  if (/^\s*(```|~~~)/.test(l)) inFence = !inFence;
  if (!inFence && PERSONAL_HINT.test(l)) warnings.push(`   第 ${i + 1} 行：${l.trim().slice(0, 70)}`);
});
if (warnings.length) {
  console.log(`  ⚠️  ${dest.split('/').pop()} 里可能还有个人内容，公开前请看一下：`);
  console.log(warnings.join('\n'));
}
