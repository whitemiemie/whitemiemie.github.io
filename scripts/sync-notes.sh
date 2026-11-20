#!/usr/bin/env bash
# 把 Obsidian 笔记库里的课程笔记同步到网站（公开版）。
#   用法：./scripts/sync-notes.sh           只同步网站上还没有的新笔记
#         ./scripts/sync-notes.sh --force   连已有的也重新同步（会覆盖网站版本上的手动修改）
#
# 规则：
#   - 只同步带 frontmatter（文件第一行是 ---）的单讲笔记；
#     「PSY111 期末复习」这种没有 frontmatter 的个人计划不会被同步。
#   - 网站和 GitHub 仓库都是公开的，所以每篇都会先经过 scripts/sanitize-note.mjs：
#     自动去掉「我的薄弱点」「和我自己的连接」这类私人小节和 %% 注释 %%，
#     去不干净的个人语气会在终端列出来，公开前要人工看一遍再提交。
set -euo pipefail

FORCE=0
[[ "${1:-}" == "--force" ]] && FORCE=1

VAULT="${NOTES_VAULT:-$HOME/workspace/个人知识笔记库/笔记/心理学}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$ROOT/src/content/notes"

# 需要同步的课程：<笔记库里的文件夹名>:<网站里的文件夹名>
COURSES=("PSY111:psy111")

for pair in "${COURSES[@]}"; do
  src="$VAULT/${pair%%:*}"
  dest="$DEST/${pair##*:}"
  [[ -d "$src" ]] || { echo "找不到 $src，跳过"; continue; }
  mkdir -p "$dest"

  count=0
  for f in "$src"/*.md; do
    [[ -f "$f" ]] || continue
    [[ "$(head -n 1 "$f")" == "---" ]] || continue
    target="$dest/$(basename "$f")"
    if [[ -f "$target" && $FORCE -eq 0 ]]; then
      echo "  已经在网站上，跳过：$(basename "$f")（要重新同步加 --force）"
      continue
    fi
    node "$ROOT/scripts/sanitize-note.mjs" "$f" "$target"
    count=$((count + 1))
  done
  echo "==> ${pair%%:*}: 同步了 $count 篇笔记到 $dest"
done
