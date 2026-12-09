# DeskFinds deepen round (Dec 2026)

Goal: raise thin, low-traffic guides to the current DeskFinds depth bar WITHOUT changing what the page is. These pages have 1-9 views in 28 days: search engines already see them, so keep their identity stable.

Queue: `scripts/deepen-audit/p1-queue.txt` (80 slugs, in order). Edit `data/guides/<slug>.ts` in place with the Edit/Write tool. Another agent is adding brand-new files under data/guides in parallel: touch ONLY the slugs in your queue, never data/guides.ts or any index file.

## Never change
guideSlug, guideTitle, metaTitle, mainKeyword, the products list identity (each product's id, rank, name, amazonUrl, imageUrl, price field), relatedGuides, lastUpdated stays unless you set it to "2026-12-10" (allowed), the file's export names and TypeScript shape.

## Rewrite to the bar (read data/guides/best-heated-shawl-wraps.ts once for tone)
- metaDescription: keep unless outside 120-160 characters; then rewrite within 120-160.
- introParagraphs: 2-3 paragraphs naming real picks and specs from this file.
- Each product description: 2-3 paragraphs (separated by \n\n), 8-10 sentences: design and real specs, tradeoffs and who it fits, ownership reality plus one comparison naming a sibling pick in this guide. Use only facts already in the file (specs, name, existing text); never invent numbers.
- pros: 4, cons: 2-3, each about 6-14 words, plain and friendly.
- buyingCriteria: 6 entries, 4-5 sentences each, at least one sentence naming picks from this guide.
- howWeEvaluated: 5 entries, 3-4 sentences each, category-specific.
- howToChoose: 6 sub-sections (by primary attribute table; by budget with entry/mid/premium tiers naming picks; option A vs B cards; a second decision table; "For <use case> Specifically" cards "Look for" and "In this comparison"; "When to Spend More" cards "Spend more if" and "Save if"). Every row names a pick from this guide.
- faq: 6 entries, 3-4 sentences each: compatibility, a common mistake, tier comparison, setup how-to, maintenance.
- Remove every price and dollar figure from copy (descriptions, pros, cons, specs, bestFor, tables, faq, intro). The product `price` field stays as is.
- No em or en dashes, no 【】, no "we tested/tried/measured", no star ratings or review counts.
- For research, one or two WebSearch queries per product cluster (printers, heated blankets, standing desks, etc.) is enough; reuse what you learn across the cluster. Real facts only.

## Gate
After each file: `node scripts/deepen-audit/check.mjs <slug>` must print PASS. Also make sure the file still parses: `node -e "require('fs').readFileSync('data/guides/<slug>.ts','utf8')"` is not enough; run `npx tsc --noEmit --skipLibCheck data/guides/<slug>.ts` is too heavy, so instead check the check.mjs PASS (it evaluates every array). If a file cannot be brought to PASS without changing its identity, revert it with `git checkout -- data/guides/<slug>.ts` and list it as skipped.

Do not run git (other than the single-file checkout above), build, tsc or dev. Final reply: slugs deepened (PASS), slugs reverted with reason.
