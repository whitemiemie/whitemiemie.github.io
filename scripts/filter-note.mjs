#!/usr/bin/env node
/**
 * 公开稿筛子：把一篇原稿（私人笔记库 knowledge-notes 里的笔记）筛成可以公开的版本。
 * 原稿本身不会被改动。
 *
 * 认的标记（和给整理笔记的 AI 的规矩一致）：
 *   整篇    frontmatter 里有 publish: true 才公开，没有就整篇跳过
 *   整节    标题里带 #private          → 删掉这个标题和它下面的内容，直到下一个同级或更高级的标题
 *   一块    > [!private] 便利贴         → 删掉整个 callout
 *   一小段  %% … %%                    → 删掉（可以跨行）
 *
 * 顺便做的整理：
 *   - frontmatter 只留网站用得到的字段（白名单），其余全部丢掉
 *   - 去掉行尾的复习卡片 ID（^t-…、^q-…）
 *   - 同一文件夹里的相对链接 [文字](06-Memory.md) → [[06-Memory|文字]]，网站会自动接到对应的公开稿
 *     指向别的文件夹（如 参考资料/）的链接只留文字
 *   - mermaid 图里的 %% 注释行删掉
 *
 * 最后做残留检查（宁可拦错，不可放过）：公开稿里还有日期、"口述""薄弱点"之类的痕迹，就不通过。
 * 修法是回原稿给那一句补上标记，而不是改公开稿。
 *
 * 用法：node scripts/filter-note.mjs <原稿.md> [公开稿.md]
 *       不给第二个参数就只检查、把结果打印出来。
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

/** 公开稿 frontmatter 只留这些字段 */
const FRONTMATTER_KEEP = ['course', 'lecture', 'title', 'takeaway', 'created', 'updated'];

/** 残留检查：公开稿里出现这些就不通过 */
const RESIDUE_CHECKS = [
  { re: /#private\b|\[!private\]/i, why: '私人标记没删干净' },
  { re: /%%/, why: '%% 注释没删干净', skipInCode: true },
  { re: /(?<![\w./–-])(?:1[0-2]|0?[1-9])\/(?:3[01]|[12]\d|0?[1-9])(?![\w/])/, why: '像是日期（如 12/8）' },
  { re: /\d{1,2}\s*月(?![龄大])/, why: '像是日期（如 10 月）' },
  {
    re: /口述|薄弱|我问|你问|你当时|你写反|你口述|我当时|我还没|已核对|核对过|作答记录|复习页|复习记录|复习计划|参考资料\/|⏳|✅|❌/,
    why: '个人痕迹',
  },
];

const PRIVATE_HEADING = /(^|\s)#private(?=\s|$)/i;
const PRIVATE_CALLOUT = /^((?:\s*>)+)\s*\[!private\]/i;
const BLOCK_ID = /\s+\^[A-Za-z0-9][A-Za-z0-9-]*\s*$/;
const MD_LINK = /(!?)\[([^\]]*)\]\(<?([^)<>\s]+)>?(?:\s+"[^"]*")?\)/g;

const quoteDepth = (line) => (line.match(/^(\s*>)+/)?.[0].match(/>/g) ?? []).length;

function splitFrontmatter(text) {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  if (lines[0] !== '---') return { fm: null, body: lines };
  const end = lines.indexOf('---', 1);
  if (end === -1) return { fm: null, body: lines };
  return { fm: lines.slice(1, end), body: lines.slice(end + 1) };
}

export function isPublished(text) {
  const { fm } = splitFrontmatter(text);
  return !!fm && fm.some((l) => /^publish:\s*(true|yes)\s*$/i.test(l));
}

/** 相对链接 → 双链；指向别处的本地链接只留文字 */
function convertLinks(line) {
  return line.replace(MD_LINK, (raw, bang, text, target) => {
    if (/^[a-z][a-z0-9+.-]*:/i.test(target)) return raw; // http:、mailto: 等外部链接原样保留
    if (bang) return ''; // 本地图片暂不支持，删掉
    let decoded = target;
    try {
      decoded = decodeURIComponent(target);
    } catch {}
    const m = decoded.match(/^(?:\.\/)?([^/]+)\.md(?:#(.+))?$/);
    if (!m) return text; // 指向别的文件夹：只留文字
    const [, name, heading] = m;
    const ref = heading ? `${name}#${heading}` : name;
    return text && text !== name ? `[[${ref}|${text}]]` : `[[${ref}]]`;
  });
}

/**
 * 筛一篇原稿。返回 { published, output, problems }：
 *   published = false：原稿没写 publish: true，不公开
 *   problems 非空：残留检查没通过，不应该写进网站
 */
export function filterNote(text) {
  const { fm, body } = splitFrontmatter(text);
  if (!fm || !fm.some((l) => /^publish:\s*(true|yes)\s*$/i.test(l))) {
    return { published: false, output: '', problems: [] };
  }

  const fmKept = fm.filter((l) => {
    const key = l.match(/^([A-Za-z_][\w-]*)\s*:/)?.[1];
    return key && FRONTMATTER_KEEP.includes(key);
  });

  const out = [];
  let fence = null; // 当前代码块的语言（'' 表示没写语言），null 表示不在代码块里
  let inComment = false;
  let skipLevel = 0; // >0：正在跳过一个 #private 节
  let calloutDepth = 0; // >0：正在跳过一个 [!private] 便利贴

  for (const raw of body) {
    let line = raw;

    // 1. %% 注释（不在代码块里时才算；可以跨行）
    if (fence === null) {
      let kept = '';
      let rest = line;
      while (true) {
        const i = rest.indexOf('%%');
        if (i === -1) {
          if (!inComment) kept += rest;
          break;
        }
        if (!inComment) kept += rest.slice(0, i);
        inComment = !inComment;
        rest = rest.slice(i + 2);
      }
      if (kept.trim() === '' && line.trim() !== '') continue; // 整行都是注释：连行一起删
      line = kept;
      if (inComment && line.trim() === '') continue;
    }

    // 2. 代码块开关（mermaid 里的 %% 注释行删掉）
    const fenceMark = line.match(/^\s*(```|~~~)\s*([\w-]*)/);
    if (fenceMark) {
      fence = fence === null ? fenceMark[2].toLowerCase() : null;
    } else if (fence === 'mermaid' && /^\s*%%/.test(line)) {
      continue;
    }

    // 3. #private 整节
    const heading = fence === null && !fenceMark && line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      if (skipLevel && level <= skipLevel) skipLevel = 0;
      if (!skipLevel && PRIVATE_HEADING.test(heading[2])) skipLevel = level;
    }
    if (skipLevel) continue;

    // 4. [!private] 便利贴
    if (fence === null && !fenceMark) {
      if (calloutDepth) {
        if (quoteDepth(line) >= calloutDepth) continue;
        calloutDepth = 0;
      }
      const callout = line.match(PRIVATE_CALLOUT);
      if (callout) {
        calloutDepth = quoteDepth(callout[1]);
        continue;
      }
    }

    // 5. 卡片 ID、链接、行尾空白
    if (fence === null) {
      if (/^\s*\^[A-Za-z0-9][A-Za-z0-9-]*\s*$/.test(line)) continue;
      line = convertLinks(line.replace(BLOCK_ID, ''));
    }
    out.push(line.replace(/[ \t]+$/, ''));
  }

  if (inComment) {
    return {
      published: true,
      output: '',
      problems: [{ line: 0, text: '', why: '有一个 %% 没有配对（注释没有结束），整篇不处理' }],
    };
  }

  // 收尾：删掉连续的分隔线和多余空行
  let bodyText = out.join('\n');
  bodyText = bodyText.replace(/(^|\n)---\n(?:\s*\n)*(?=---\n|---$)/g, '$1');
  bodyText = bodyText.replace(/\n(?:\s*\n)*---\s*$/, '');
  bodyText = bodyText.replace(/\n{3,}/g, '\n\n').trim();

  const output = ['---', ...fmKept, '---', '', bodyText, ''].join('\n');
  return { published: true, output, problems: checkResidue(output) };
}

/** 残留检查：逐行扫，返回 [{ line, text, why }] */
export function checkResidue(output) {
  const problems = [];
  let inCode = false;
  output.split('\n').forEach((text, i) => {
    if (/^\s*(```|~~~)/.test(text)) inCode = !inCode;
    for (const { re, why, skipInCode } of RESIDUE_CHECKS) {
      if (skipInCode && inCode) continue;
      if (re.test(text)) {
        problems.push({ line: i + 1, text: text.trim(), why });
        break;
      }
    }
  });
  return problems;
}

// 命令行
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [src, dest] = process.argv.slice(2);
  if (!src) {
    console.error('用法：node scripts/filter-note.mjs <原稿.md> [公开稿.md]');
    process.exit(2);
  }
  const { published, output, problems } = filterNote(readFileSync(src, 'utf8'));
  if (!published) {
    console.log('原稿没有 publish: true，不公开。');
    process.exit(0);
  }
  if (problems.length) {
    console.log(`残留检查没通过（${problems.length} 处）：`);
    for (const p of problems) console.log(`  公开稿第 ${p.line} 行 · ${p.why}：${p.text.slice(0, 80)}`);
    process.exit(1);
  }
  if (dest) writeFileSync(dest, output);
  else process.stdout.write(output);
  console.error('检查通过。');
}
