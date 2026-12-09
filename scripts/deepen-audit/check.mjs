// Deepen gate for one guide: node scripts/deepen-audit/check.mjs <slug>
// Compares data/guides/<slug>.ts to git HEAD: products (id, name, amazonUrl, imageUrl, rank), slug, titles and
// relatedGuides must be unchanged; depth bar must pass; no prices, dashes or brackets in copy.
import { readFileSync } from "fs";
import { execFileSync } from "child_process";
const slug = process.argv[2];
const ev = (src, n) => { const m = src.match(new RegExp(`export const ${n}\\b[^=]*=\\s*(\\[[\\s\\S]*?\\n\\])`)); return m ? Function(`return (${m[1]})`)() : null; };
const str = (src, n) => (src.match(new RegExp(`export const ${n} = "([^"]*)"`)) || [])[1];
const now = readFileSync(`data/guides/${slug}.ts`, "utf8");
const old = execFileSync("git", ["show", `HEAD:data/guides/${slug}.ts`], { encoding: "utf8" });
const sent = (s) => (String(s).match(/[.!?](\s|$)/g) || []).length;
const iss = [];
for (const n of ["guideSlug", "guideTitle", "metaTitle", "mainKeyword"]) if (str(now, n) !== str(old, n)) iss.push(`changed ${n}`);
const P = ev(now, "products"), PO = ev(old, "products");
if (JSON.stringify(P.map((p) => [p.id, p.rank, p.name, p.amazonUrl, p.imageUrl])) !== JSON.stringify(PO.map((p) => [p.id, p.rank, p.name, p.amazonUrl, p.imageUrl]))) iss.push("products identity changed");
if (JSON.stringify(ev(now, "relatedGuides") ?? now.match(/relatedGuides[\s\S]*$/)?.[0]) !== JSON.stringify(ev(old, "relatedGuides") ?? old.match(/relatedGuides[\s\S]*$/)?.[0])) iss.push("relatedGuides changed");
const d = str(now, "metaDescription") || ""; if (d.length < 120 || d.length > 160) iss.push(`metaDescription ${d.length}`);
const bad = P.filter((p) => { const ps = String(p.description).split("\n\n"); return ps.length < 2 || ps.length > 3 || sent(p.description) < 8; }).length; if (bad) iss.push(`desc ${bad}`);
if (P.some((p) => (p.pros || []).length < 4 || (p.cons || []).length < 2)) iss.push("pros/cons count");
const bc = ev(now, "buyingCriteria") || []; if (bc.length < 5 || bc.some((c) => sent(c.explanation) < 4)) iss.push("criteria");
const hw = ev(now, "howWeEvaluated") || []; if (hw.length < 5 || hw.some((h) => sent(h.description) < 3)) iss.push("eval");
const h2 = ev(now, "howToChoose") || []; if (h2.length < 6) iss.push(`h2c ${h2.length}`);
const fq = ev(now, "faq") || []; if (fq.length < 6 || fq.some((q) => sent(q.a) < 3)) iss.push("faq");
const copy = JSON.stringify([P.map((p) => [p.description, p.pros, p.cons, p.specs, p.bestFor]), bc, hw, h2, fq, ev(now, "introParagraphs")]);
if (/\$\d/.test(copy)) iss.push("price in copy");
if (/[–—【】]/.test(copy)) iss.push("dash or bracket");
if (/\bwe (tested|tried|measured)\b/i.test(copy)) iss.push("we tested");
console.log(iss.length ? "FAIL " + iss.join(", ") : "PASS");
