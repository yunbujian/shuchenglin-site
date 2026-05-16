# AI-fighter Handoff

## Current State

- Project: Next.js 16 visual essay for “AI时代的巨大希望”
- Production URL: https://dazzling-brahmagupta-1829ef.vercel.app
- GitHub repo: `shuimaoiko/AI-fighter`
- Active branch: `claude/dazzling-brahmagupta-1829ef`

## Latest Decisions

- Chapter turn phrases currently use the cleaner version:
  - 起点：不同形式载体的价值相差巨大
  - 破局：第一次把想法拆到能运行
  - 转向：换一条还能继续试错的路
  - 狂欢：群里的创造力开始集中爆发
  - 希望：AI时代是给年轻人的机会
- `Scene00` keeps the earlier rotating-origin reveal, and now presents `2026 / IP 训练营` as a large title moment instead of a small corner index.
- `Scene05` first frenzy page headline is now “那一天，群里铺天盖地出图”; the later bridge still keeps “意外打开了，狂欢的大门”.
- The obsolete long-form psychological turn copy has been removed from page copy and handoff notes.
- `Scene06` holds “我看到了巨大的希望。” longer so the final character does not flash and disappear.
- `Scene06` epilogue uses a left-title/right-copy layout to avoid overlap with the chapter tag.
- `Scene08` heading is now “成功的经验” with a stronger editorial title treatment.
- `Scene09` no longer uses the red core or horizon line; the ending is a quieter black-field composition.
- Final page copy is now: “故事还未结束。AI时代，万木同行。”

## Workflow Notes

- Avoid starting a dev server unless explicitly needed; previous local dev runs were heavy on the machine.
- Prefer `npm --prefix "<worktree>" run build` for verification.
- Deploy major visual changes to Vercel for review.
- Only push GitHub when explicitly requested.
- Follow `AGENTS.md`: read relevant Next docs in `node_modules/next/dist/docs/` before code edits.
