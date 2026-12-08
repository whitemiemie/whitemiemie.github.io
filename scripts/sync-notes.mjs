#!/usr/bin/env node
/**
 * 制作公开稿：从 GitHub 上的私人笔记库（原稿）筛出公开版本，放进网站。
 *
 *   npm run notes               拉最新的原稿 → 筛 → 写进 src/content/notes/
 *   npm run notes -- --dry-run  只看会发生什么，不写文件
 *
 * 流程：
 *   1. 把 GitHub 上的 knowledge-notes 拉到 .cache/knowledge-notes。这是网站自己的只读副本，
 *      不会碰本机的笔记库，也不会往原稿推任何东西。只有已经推送到 GitHub 的内容才会被用到。
 *   2. 每篇原稿经过 scripts/filter-note.mjs：没有 publish: true 的跳过，有的筛成公开稿。
 *   3. 公开稿写进 src/content/notes/<课程>/。原稿里不再公开的笔记，网站上的公开稿也会删掉。
 *   4. 残留检查没通过的笔记不会写进网站（网站上原有的版本保持不变），终端会列出是哪一行。
 *      修法：回原稿给那一句补上标记，推送到 GitHub 后再跑一次。不要直接改公开稿，下次会被覆盖。
 *
 *   5. 检查英文 / 马来文翻译稿（src/content/note-translations/<语言>/<课程>/）：
 *      没翻译的、公开稿更新后过期的，都会列出来；公开稿删掉了的，翻译稿也一起删。
 *      翻译稿照着公开稿翻（不经过原稿），frontmatter 里的 source 是那版公开稿的指纹。
 *
 * 跑完用 git diff 看一遍公开稿改了什么，确认没问题再提交。
 *
 * 测试用：--from <文件夹> 用本机的一个文件夹代替 GitHub 上的原稿（文件夹结构要和笔记库一样）。
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { filterNote } from './filter-note.mjs';
import { noteBody, noteHash } from '../src/lib/note-hash.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const REPO = process.env.NOTES_REPO ?? 'git@github.com:whitemiemie/knowledge-notes.git';
const CACHE = join(ROOT, '.cache', 'knowledge-notes');
const DEST = join(ROOT, 'src', 'content', 'notes');
const TRANSLATIONS = join(ROOT, 'src', 'content', 'note-translations');
const TRANSLATION_LANGS = ['en', 'ms'];

/** 要公开的课程：原稿里的文件夹 → 网站里的文件夹 */
const COURSES = [{ from: '笔记/心理学/PSY111', to: 'psy111' }];

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const fromIndex = args.indexOf('--from');
const localSource = fromIndex !== -1 ? resolve(args[fromIndex + 1]) : null;

const git = (...a) => execFileSync('git', a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString().trim();

function pullSource() {
  if (localSource) {
    console.log(`原稿：本机文件夹 ${localSource}（测试用）\n`);
    return localSource;
  }
  if (existsSync(join(CACHE, '.git'))) {
    git('-C', CACHE, 'fetch', '--depth', '1', '-q', 'origin');
    git('-C', CACHE, 'reset', '--hard', '-q', 'FETCH_HEAD');
  } else {
    mkdirSync(dirname(CACHE), { recursive: true });
    git('clone', '--depth', '1', '-q', REPO, CACHE);
  }
  console.log(`原稿：GitHub knowledge-notes @ ${git('-C', CACHE, 'log', '-1', '--format=%h %s')}\n`);
  return CACHE;
}

const source = pullSource();
let failed = 0;

for (const { from, to } of COURSES) {
  const srcDir = join(source, from);
  const destDir = join(DEST, to);
  if (!existsSync(srcDir)) {
    console.log(`找不到原稿文件夹 ${from}，跳过`);
    continue;
  }
  if (!dryRun) mkdirSync(destDir, { recursive: true });

  console.log(`== ${from} → src/content/notes/${to}/`);
  const keep = new Set();

  for (const name of readdirSync(srcDir).filter((f) => f.endsWith('.md')).sort()) {
    const { published, output, problems } = filterNote(readFileSync(join(srcDir, name), 'utf8'));
    if (!published) {
      console.log(`  · 不公开    ${name}`);
      continue;
    }
    keep.add(name);
    const target = join(destDir, name);
    if (problems.length) {
      failed++;
      const note = existsSync(target) ? '网站上保留原来的版本' : '这篇先不上网站';
      console.log(`  ✗ 没通过    ${name}（${note}）`);
      for (const p of problems) console.log(`      公开稿第 ${p.line} 行 · ${p.why}：${p.text.slice(0, 70)}`);
      continue;
    }
    const before = existsSync(target) ? readFileSync(target, 'utf8') : null;
    const status = before === null ? '新增' : before === output ? '没变化' : '更新';
    if (!dryRun && before !== output) writeFileSync(target, output);
    console.log(`  ✓ ${status.padEnd(4, '　')}  ${name}`);
  }

  // 原稿里已经不公开的，网站上的公开稿也删掉
  if (existsSync(destDir)) {
    for (const name of readdirSync(destDir).filter((f) => f.endsWith('.md'))) {
      if (keep.has(name)) continue;
      if (!dryRun) unlinkSync(join(destDir, name));
      console.log(`  − 删除      ${name}（原稿里没有标 publish: true）`);
    }
  }
}

/* ---------- 翻译稿 ---------- */

let toTranslate = 0;
console.log(`\n== 翻译稿（${TRANSLATION_LANGS.join(' / ')}）${dryRun ? '：按网站上现有的公开稿检查' : ''}`);
for (const { to } of COURSES) {
  const destDir = join(DEST, to);
  if (!existsSync(destDir)) continue;
  const notes = readdirSync(destDir).filter((f) => f.endsWith('.md')).sort();
  for (const lang of TRANSLATION_LANGS) {
    const trDir = join(TRANSLATIONS, lang, to);
    for (const name of notes) {
      const hash = noteHash(noteBody(readFileSync(join(destDir, name), 'utf8')));
      const trPath = join(trDir, name);
      if (!existsSync(trPath)) {
        toTranslate++;
        console.log(`  ✗ 还没翻译  ${lang}/${to}/${name}`);
        continue;
      }
      const source = readFileSync(trPath, 'utf8').match(/^source:\s*["']?([0-9a-f]+)/m)?.[1];
      if (source !== hash) {
        toTranslate++;
        console.log(`  ✗ 需要重翻  ${lang}/${to}/${name}（公开稿更新了，现在的指纹是 ${hash}）`);
      }
    }
    if (existsSync(trDir)) {
      for (const name of readdirSync(trDir).filter((f) => f.endsWith('.md'))) {
        if (notes.includes(name)) continue;
        if (!dryRun) unlinkSync(join(trDir, name));
        console.log(`  − 删除      ${lang}/${to}/${name}（公开稿已经没有这篇）`);
      }
    }
  }
}
if (!toTranslate) console.log('  ✓ 都是最新的');
else
  console.log(
    `  有 ${toTranslate} 份翻译要补：照着公开稿翻成对应语言，frontmatter 的 source 写上面的指纹。\n` +
      '  还没翻的那几讲，英文 / 马来文页面会先显示中文原稿，并在顶上说明。'
  );

console.log(dryRun ? '\n（--dry-run：没有写任何文件）' : '\n完成。用 git diff 看一遍公开稿改了什么，再提交。');
if (failed) {
  console.log(`有 ${failed} 篇没通过残留检查：回原稿补上标记，推送到 GitHub 后再跑一次。`);
  process.exit(1);
}
