/**
 * 让 Obsidian 写的笔记在网站上长得一样：
 *   1. Callout：> [!note] 标题 / > [!tip]- 可折叠标题
 *   2. 双链：[[06-Memory]] / [[06-Memory|记忆]] / [[06-Memory#小标题]]
 *      同目录下有这篇笔记就变成链接，没有（还没整理）就渲染成灰色文字。
 *
 * 只依赖 Node 内置模块，不引第三方 remark 插件。
 */
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { slugify } from './slug.mjs';

const CALLOUT_RE = /^\[!([\w-]+)\]([+-]?)[ \t]*/;
const WIKILINK_RE = /\[\[([^\]|#]+)(?:#([^\]|]+))?(?:\|([^\]]+))?\]\]/g;

/** 递归遍历：对每个节点调用 fn(node, parent)，fn 返回 'skip' 时不进入子节点 */
function walk(node, fn, parent = null) {
  if (fn(node, parent) === 'skip') return;
  if (!node.children) return;
  // 拷贝一份再遍历，因为 fn 可能替换 children
  for (const child of [...node.children]) walk(child, fn, node);
}

/* ---------------- Callout ---------------- */

function transformCallout(node) {
  const first = node.children[0];
  if (!first || first.type !== 'paragraph') return;
  const head = first.children[0];
  if (!head || head.type !== 'text') return;
  const m = head.value.match(CALLOUT_RE);
  if (!m) return;

  const type = m[1].toLowerCase();
  const fold = m[2]; // '-' 默认折叠，'+' 默认展开，'' 不可折叠
  head.value = head.value.slice(m[0].length);

  // 标题 = 第一段里第一个换行之前的所有行内节点
  const titleNodes = [];
  const restNodes = [];
  let inTitle = true;
  for (const child of first.children) {
    if (!inTitle) {
      restNodes.push(child);
      continue;
    }
    if (child.type === 'text' && child.value.includes('\n')) {
      const i = child.value.indexOf('\n');
      const before = child.value.slice(0, i);
      const after = child.value.slice(i + 1);
      if (before) titleNodes.push({ type: 'text', value: before });
      if (after) restNodes.push({ type: 'text', value: after });
      inTitle = false;
    } else if (child.type === 'break') {
      inTitle = false;
    } else {
      titleNodes.push(child);
    }
  }

  const hasTitle = titleNodes.some((n) => n.type !== 'text' || n.value.trim());
  const title = hasTitle ? titleNodes : [{ type: 'text', value: type.charAt(0).toUpperCase() + type.slice(1) }];

  const bodyChildren = [];
  if (restNodes.length) bodyChildren.push({ type: 'paragraph', children: restNodes });
  bodyChildren.push(...node.children.slice(1));

  const foldable = fold === '-' || fold === '+';

  node.data = {
    hName: foldable ? 'details' : 'aside',
    hProperties: {
      className: ['callout', `callout--${type}`],
      dataCallout: type,
      ...(fold === '+' ? { open: true } : {}),
    },
  };
  node.children = [
    {
      type: 'paragraph',
      children: title,
      data: { hName: foldable ? 'summary' : 'p', hProperties: { className: ['callout__title'] } },
    },
    {
      type: 'calloutBody',
      children: bodyChildren,
      data: { hName: 'div', hProperties: { className: ['callout__body'] } },
    },
  ];
}

/* ---------------- 双链 ---------------- */

/** 还没整理的那一讲：鼠标移上去的提示，按笔记所在的文件夹判断语言 */
const PENDING_HINT = {
  zh: '这一讲的笔记还在整理',
  en: 'Notes for this lecture are still being written',
  ms: 'Nota kuliah ini masih disusun',
};
const langOf = (path) => path?.match(/[\\/]note-translations[\\/](en|ms)[\\/]/)?.[1] ?? 'zh';

function splitWikilinks(textNode, notesDir, hint) {
  const value = textNode.value;
  WIKILINK_RE.lastIndex = 0;
  if (!WIKILINK_RE.test(value)) return null;
  WIKILINK_RE.lastIndex = 0;

  const out = [];
  let last = 0;
  for (const m of value.matchAll(WIKILINK_RE)) {
    const [raw, target, heading, alias] = m;
    if (m.index > last) out.push({ type: 'text', value: value.slice(last, m.index) });
    const name = target.trim();
    const label = (alias ?? name).trim();
    const exists = notesDir && existsSync(join(notesDir, `${name}.md`));
    if (exists) {
      out.push({
        type: 'link',
        url: `../${slugify(name)}/${heading ? `#${slugify(heading)}` : ''}`,
        children: [{ type: 'text', value: label }],
        data: { hProperties: { className: ['wikilink'] } },
      });
    } else {
      out.push({
        type: 'emphasis',
        children: [{ type: 'text', value: label }],
        data: {
          hName: 'span',
          hProperties: { className: ['wikilink', 'wikilink--pending'], title: hint },
        },
      });
    }
    last = m.index + raw.length;
  }
  if (last < value.length) out.push({ type: 'text', value: value.slice(last) });
  return out;
}

export default function remarkObsidian() {
  return (tree, file) => {
    const notesDir = file.path ? dirname(file.path) : null;
    const hint = PENDING_HINT[langOf(file.path)];

    walk(tree, (node) => {
      if (node.type === 'blockquote') transformCallout(node);
    });

    walk(tree, (node) => {
      if (node.type === 'link' || node.type === 'code' || node.type === 'inlineCode') return 'skip';
      if (!node.children) return;
      const next = [];
      let changed = false;
      for (const child of node.children) {
        if (child.type === 'text') {
          const parts = splitWikilinks(child, notesDir, hint);
          if (parts) {
            next.push(...parts);
            changed = true;
            continue;
          }
        }
        next.push(child);
      }
      if (changed) node.children = next;
    });
  };
}
