// DeskFinds batch 1: turn writer content (content/<slug>.json) + Creators API pool (pool/<slug>.json)
// into data/guides/<slug>.ts in the site's current rich-guide shape, then append data/guides.ts
// registry entries. Run `node scripts/generate-guides-index.mjs` afterwards.
// Usage (from repo root): node scripts/df-batch2/assemble.mjs
import { readFileSync, writeFileSync, readdirSync, existsSync } from "fs";
const B = "scripts/df-batch2/";
const plan = Object.fromEntries(JSON.parse(readFileSync(B + "plan.json", "utf8")).map((p) => [p.slug, p]));
const SUB = { heated: ["compact-home-office", "home-comfort"], notebook: ["compact-home-office", "desk-accessories"], extender: ["compact-home-office", "laptop-screen-extenders"], dock: ["compact-home-office", "docking-stations"], tablet: ["compact-home-office", "desk-accessories"], gift: ["desk-setup", "desk-accessories"], "walking pad": ["compact-home-office", "walking-pads"], headset: ["desk-setup", "audio"] };
const ok = (s) => existsSync(`data/guides/${s}.ts`) || (plan[s] && existsSync(`${B}content/${s}.json`) && !JSON.parse(readFileSync(`${B}content/${s}.json`, "utf8")).skip);
const titleOf = (s) => {
  if (plan[s]) return plan[s].title;
  const m = readFileSync(`data/guides/${s}.ts`, "utf8").match(/export const guideTitle = "([^"]+)"/);
  return m ? m[1].replace(/^\d+ /, "").replace(/ (in )?\(?2026\)?$/, "") : s;
};
const J = (v) => JSON.stringify(v, null, 2);
const built = [], reg = [];
for (const f of readdirSync(B + "content")) {
  const slug = f.replace(/\.json$/, "");
  const c = JSON.parse(readFileSync(B + "content/" + f, "utf8"));
  if (c.skip) { console.log("SKIP", slug); continue; }
  const text = JSON.stringify({ ...c, guideTitle: "", metaTitle: "" });
  if (/[–—【】]/.test(text) || /\$\d/.test(text)) { console.log("REJECT (dash/bracket/price)", slug); continue; }
  const pool = JSON.parse(readFileSync(`${B}pool/${slug}.json`, "utf8"));
  const products = c.products.map((p, k) => {
    const it = pool.picks[p.i];
    return { id: `${slug}-${k + 1}`, rank: k + 1, badge: p.badge, name: p.name, price: it.price != null ? `$${it.price}` : "", rating: null, reviews: null, imageUrl: it.img, amazonUrl: `https://www.amazon.com/dp/${it.asin}?tag=deskfinds0d-20`, description: p.description, specs: p.specs, pros: p.pros, cons: p.cons, bestFor: p.bestFor };
  });
  const related = [...new Set(c.related || [])].filter((s) => s !== slug && ok(s)).slice(0, 5).map((s) => ({ href: `/guide/${s}`, title: titleOf(s) }));
  const out = [
    `export const guideSlug = ${JSON.stringify(slug)};`,
    `export const guideTitle = ${JSON.stringify(c.guideTitle)};`,
    `export const metaTitle = ${JSON.stringify(c.metaTitle)};`,
    `export const metaDescription = ${JSON.stringify(c.metaDescription)};`,
    `export const mainKeyword = ${JSON.stringify(plan[slug].keyword.replace(/^best /, ""))};`,
    `export const introParagraphs = ${J(c.introParagraphs)};`,
    `export const lastUpdated = "2026-12-09";`,
    `export const readTime = "12 min";`,
    `export const heroImage = ${JSON.stringify(products[0].imageUrl)};`,
    ``,
    `export interface GuideProduct {\n  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;\n  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;\n}`,
    ``,
    `export const products: GuideProduct[] = ${J(products)};`,
    ``,
    `export interface BuyingCriterion { criterion: string; explanation: string; }`,
    `export const buyingCriteria: BuyingCriterion[] = ${J(c.buyingCriteria)};`,
    ``,
    `export interface HowWeEvaluatedItem { title: string; description: string; }`,
    `export const howWeEvaluated: HowWeEvaluatedItem[] = ${J(c.howWeEvaluated)};`,
    ``,
    `export interface HowToChooseSection { subheading: string; intro?: string; table?: { headers: string[]; rows: string[][] }; cards?: { label: string; text: string }[]; note?: string; }`,
    `export const howToChoose: HowToChooseSection[] = ${J(c.howToChoose)};`,
    ``,
    `export interface FaqItem { q: string; a: string; }`,
    `export const faq: FaqItem[] = ${J(c.faq)};`,
    ``,
    `export const relatedGuides = ${J(related)};`,
    ``,
  ].join("\n");
  writeFileSync(`data/guides/${slug}.ts`, out);
  const [cat, sub] = SUB[plan[slug].seed];
  reg.push(`  {\n    title: ${JSON.stringify(c.guideTitle)},\n    slug: ${JSON.stringify(slug)},\n    categorySlug: "${cat}",\n    subcategorySlug: "${sub}",\n    description: ${JSON.stringify(c.metaDescription)},\n    mainKeyword: ${JSON.stringify(plan[slug].keyword.replace(/^best /, ""))},\n    subKeywords: [],\n    heroImage: ${JSON.stringify(products[0].imageUrl)},\n    lastUpdated: "2026-12-09",\n    author: "Jamie Cole",\n    readTime: "12 min",\n    recommendedProductIds: [],\n    sections: [],\n    faq: [],\n    relatedGuideSlugs: ${JSON.stringify(related.map((r) => r.href.slice(7)))},\n    buyingCriteria: [],\n  },`);
  built.push(slug);
}
let g = readFileSync("data/guides.ts", "utf8");
const fresh = reg.filter((e) => !g.includes(`slug: ${e.match(/slug: ("[^"]+")/)[1]},`));
const end = g.lastIndexOf("\n];");
g = g.slice(0, end) + "\n" + fresh.join("\n") + g.slice(end);
writeFileSync("data/guides.ts", g);
writeFileSync(B + "built.txt", built.join("\n") + "\n");
console.log("built", built.length, "registered", fresh.length);
