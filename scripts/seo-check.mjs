// Validate the actual pre-rendered output, not only the page registry.
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

const dist = new URL("../dist/", import.meta.url);
const files = [];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.name.endsWith(".html")) files.push(path);
  }
}
await walk(dist.pathname);
assert(files.length > 1, "Build the complete public site before checking SEO");
const canonicalPages = new Map();
const titles = new Set();
let publicCount = 0;
for (const file of files) {
  const doc = new JSDOM(await readFile(file, "utf8")).window.document;
  if (doc.querySelector('meta[http-equiv="refresh"]')) continue;
  if (file.includes("/admin/") || file.includes("/reset-password/")) {
    // The staff area may only ship as an empty, non-indexable shell.
    assert.equal(doc.querySelector("#root")?.innerHTML.trim(), "", "Private admin pages must never be pre-rendered");
    assert(
      (doc.querySelector('meta[name="robots"]')?.content ?? "").includes("noindex"),
      "Admin shell must be noindex",
    );
    assert(!doc.querySelector('link[rel="canonical"]'), "Admin shell must not declare a canonical address");
    continue;
  }
  assert.equal(doc.querySelectorAll("h1").length, 1, `${file}: expected one H1`);
  const title = doc.querySelector("title")?.textContent?.trim();
  assert(title, `${file}: missing title`);
  const robots = doc.querySelector('meta[name="robots"]')?.content ?? "";
  if (file.endsWith("/404.html")) {
    assert(robots.includes("noindex"), "404 must be noindex");
    continue;
  }
  assert(!file.includes("/admin/"), "Private admin pages must never be pre-rendered");
  assert(!titles.has(title), `${file}: duplicate page title`);
  titles.add(title);
  assert(
    doc.querySelector('meta[name="description"]')?.content?.trim(),
    `${file}: missing description`,
  );
  const links = doc.querySelectorAll('link[rel="canonical"]');
  assert.equal(links.length, 1, `${file}: expected one canonical`);
  const canonical = links[0].href;
  const url = new URL(canonical);
  assert.equal(url.protocol, "https:", `${file}: canonical must use HTTPS`);
  assert(!url.pathname.startsWith("/admin/"), "Admin canonical leaked into public output");
  assert(!canonicalPages.has(canonical), `${file}: duplicate canonical`);
  canonicalPages.set(canonical, !robots.includes("noindex"));
  assert.equal(
    doc.querySelector('meta[property="og:url"]')?.content,
    canonical,
    `${file}: sharing URL mismatch`,
  );
  const schemas = doc.querySelectorAll('script[type="application/ld+json"]');
  assert(schemas.length, `${file}: missing structured data`);
  for (const schema of schemas)
    assert.equal(JSON.parse(schema.textContent)["@context"], "https://schema.org");
  publicCount++;
}
const robots = await readFile(new URL("robots.txt", dist), "utf8");
let sitemap;
try {
  sitemap = await readFile(new URL("sitemap.xml", dist), "utf8");
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
if (sitemap) {
  const xml = new JSDOM(sitemap, { contentType: "text/xml" }).window.document;
  const locations = [...xml.querySelectorAll("url > loc")].map((el) => el.textContent);
  assert.equal(new Set(locations).size, locations.length, "Duplicate sitemap URLs");
  assert.equal(
    locations.length,
    [...canonicalPages.values()].filter(Boolean).length,
    "Sitemap must cover exactly the indexable pages",
  );
  for (const location of locations)
    assert.equal(canonicalPages.get(location), true, `Invalid sitemap entry: ${location}`);
  const llms = await readFile(new URL("llms.txt", dist), "utf8");
  assert(!llms.includes("/admin/"), "Private paths leaked into llms.txt");
  assert(robots.includes("Sitemap:"), "Production robots.txt must reference the sitemap");
} else {
  assert(robots.includes("Disallow: /"), "Non-indexable builds must block crawling");
  assert(
    [...canonicalPages.values()].every((value) => !value),
    "Preview pages must all be noindex",
  );
}
console.log(`SEO checks passed for ${publicCount} pre-rendered public pages and the 404 document.`);
