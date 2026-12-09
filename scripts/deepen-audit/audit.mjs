// Deepen audit: scores every rich "best" guide on thinness x cluster potential, using a GA4
// "Page title" export (28 days) for traffic. Pages with >= 10 views are excluded (never edit pages
// that rank). Usage: node scripts/deepen-audit/audit.mjs <ga-export.csv>  -> scripts/deepen-audit/deepen-plan.csv
import { readFileSync, readdirSync, writeFileSync, existsSync } from "fs";
const ga = readFileSync(process.argv[2], "utf8").split("\n").slice(10);
const views = {};
for (const l of ga) { const m = l.match(/^"?(.*?)"?,(\d+),/); if (m) views[m[1].split("|")[0].trim().toLowerCase()] = (views[m[1].split("|")[0].trim().toLowerCase()] || 0) + +m[2]; }
const words = (s) => String(s).split(/\s+/).filter(Boolean).length;
const sent = (s) => (String(s).match(/[.!?](\s|$)/g) || []).length;
const ev = (src, name) => { const m = src.match(new RegExp(`export const ${name}\\b[^=]*=\\s*(\\[[\\s\\S]*?\\n\\])`)); if (!m) return null; try { return Function(`return (${m[1]})`)(); } catch { return null; } };
const noun = (slug) => slug.replace(/^best-/, "").replace(/-(for|with|without|that|under)-.*$/, "").split("-").slice(-2).join("-");
const rows = [];
for (const f of readdirSync("data/guides")) {
  if (!f.startsWith("best-")) continue;
  const src = readFileSync("data/guides/" + f, "utf8");
  if (!/export const products/.test(src)) continue;
  const slug = f.replace(/\.ts$/, "");
  const p = ev(src, "products") || [], bc = ev(src, "buyingCriteria") || [], hwe = ev(src, "howWeEvaluated") || [], h2c = ev(src, "howToChoose") || [], faq = ev(src, "faq") || [], intro = ev(src, "introParagraphs") || [];
  const tl = [(src.match(/export const metaTitle = "([^"]+)"/) || [])[1], (src.match(/export const guideTitle = "([^"]+)"/) || [])[1]].filter(Boolean).map((s) => s.toLowerCase().trim());
  const key = (s) => s.toLowerCase().replace(/\(2026\)|in 2026|2026|honestly reviewed|reviewed|[^a-z0-9 ]/g, " ").replace(/^\s*\d+\s+/, "").replace(/\s+/g, " ").trim();
  let v = 0; for (const t of tl) if (views[t] != null) { v = Math.max(v, views[t]); }
  if (!v) { const ks = new Set(tl.map(key)); for (const [k, n] of Object.entries(views)) if (ks.has(key(k))) v = Math.max(v, n); }
  const title = tl[0] || "";
  const total = words(JSON.stringify([p, bc, hwe, h2c, faq, intro]));
  const issues = [];
  if (total < 2500) issues.push(`words ${total}`);
  if (p.length < 5) issues.push(`products ${p.length}`);
  const thinDesc = p.filter((x) => String(x.description || "").split("\n\n").length < 2 || sent(x.description) < 6).length; if (thinDesc) issues.push(`thinDesc ${thinDesc}`);
  if (bc.length < 5 || bc.some((c) => sent(c.explanation) < 3)) issues.push("criteria");
  if (hwe.length < 4 || hwe.some((h) => words(h.description) < 30)) issues.push("eval");
  if (h2c.length < 6) issues.push(`h2c ${h2c.length}`);
  if (faq.length < 5 || faq.some((q) => sent(q.a) < 2)) issues.push(`faq ${faq.length}`);
  if (/\$\d/.test(JSON.stringify([p.map((x) => [x.description, x.pros, x.cons]), bc, h2c, faq]))) issues.push("price-in-copy");
  const literal = existsSync(`app/(site)/guide/${slug}/page.tsx`);
  const parseFail = !(ev(src, "products") || []).length;
  rows.push({ slug, literal, parseFail, noun: noun(slug), views: v, total, issues, under: /-under-\d+$/.test(slug) });
}
const nv = {}, nc = {};
for (const r of rows) { nv[r.noun] = (nv[r.noun] || 0) + r.views; nc[r.noun] = (nc[r.noun] || 0) + 1; }
for (const r of rows) {
  r.clusterVpf = +(nv[r.noun] / nc[r.noun]).toFixed(2);
  r.thin = r.issues.length;
  r.score = +(r.thin * (1 + r.clusterVpf) * (r.under ? 0.5 : 1)).toFixed(2);
}
const cand = rows.filter((r) => r.views < 10 && r.thin > 0).sort((a, b) => b.score - a.score);
const severe = (r) => r.total < 2200 || r.issues.some((i) => /^(products|h2c|thinDesc [3-9]|criteria)/.test(i));
const pri = (r) => r.parseFail ? "CHECK" : (r.views >= 1 && r.clusterVpf >= 3 && severe(r) && !r.under) ? "P1" : (r.clusterVpf >= 3 && severe(r) && !r.under) ? "P2" : "P3";
const order = { P1: 0, P2: 1, CHECK: 2, P3: 3 }; cand.sort((a, b) => order[pri(a)] - order[pri(b)] || b.clusterVpf - a.clusterVpf || b.thin - a.thin);
writeFileSync("scripts/deepen-audit/deepen-plan.csv", "priority,slug,route,cluster,views28d,cluster_views_per_guide,words,issues,url\n" + cand.map((r) => [pri(r), r.slug, r.literal ? "literal-page" : "dynamic", r.noun, r.views, r.clusterVpf, r.total, `"${r.issues.join("; ")}"`, `https://www.deskfinds.com/guide/${r.slug}`].join(",")).join("\n") + "\n");
const c = (k) => cand.filter((r) => pri(r) === k).length;
console.log(`rich best guides ${rows.length}, excluded ranking (>=10 views) ${rows.filter((r) => r.views >= 10).length}, thin candidates ${cand.length}: P1 ${c("P1")} P2 ${c("P2")} P3 ${c("P3")} CHECK(unparsed) ${c("CHECK")}`);
const iss = {}; for (const r of cand) for (const i of r.issues) { const k = i.split(" ")[0]; iss[k] = (iss[k] || 0) + 1; } console.log(iss);
const cl = {}; for (const r of cand.filter((r) => pri(r) === "P1")) cl[r.noun] = (cl[r.noun] || 0) + 1;
console.log("P1 by cluster", Object.entries(cl).sort((a, b) => b[1] - a[1]).slice(0, 20));
