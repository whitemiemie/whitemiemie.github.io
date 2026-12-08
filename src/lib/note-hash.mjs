/**
 * 公开稿正文的指纹。
 * 英文 / 马来文翻译稿的 frontmatter 里记着 `source: <指纹>`，表示「这份翻译是照着哪一版公开稿翻的」。
 * 公开稿一更新，指纹就对不上，scripts/sync-notes.mjs 会列出需要重新翻译的笔记。
 *
 * 只算正文（frontmatter 之后的部分），首尾空白不算，换行统一成 \n，
 * 这样网站（Astro 读到的 entry.body）和同步脚本（直接读文件）算出来的结果一致。
 */
import { createHash } from 'node:crypto';

export function noteHash(body) {
  const text = String(body ?? '').replace(/\r\n/g, '\n').trim();
  return createHash('sha256').update(text).digest('hex').slice(0, 12);
}

/** 去掉开头的 frontmatter，只留正文 */
export function noteBody(fileText) {
  const text = String(fileText).replace(/\r\n/g, '\n');
  const m = text.match(/^---\n[\s\S]*?\n---(?:\n|$)/);
  return m ? text.slice(m[0].length) : text;
}
