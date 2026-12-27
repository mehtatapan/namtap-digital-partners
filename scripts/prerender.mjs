// Writes static HTML for every public page into dist/, plus sitemap.xml, robots.txt and llms.txt.
// Run by `bun run build` after the browser and renderer bundles are built.
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const app = await import(pathToFileURL(join(root, "dist-ssr", "entry-server.js")).href);

const template = await readFile(join(dist, "index.html"), "utf8");
if (!/<!--head:start-->[\s\S]*<!--head:end-->/.test(template) || !template.includes('<div id="root"></div>')) {
  throw new Error("index.html is missing the head markers or the empty #root element");
}
const page = (head, html) =>
  template
    .replace(/<!--head:start-->[\s\S]*<!--head:end-->/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);

const write = async (file, content) => {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content);
};

let count = 0;
for (const p of app.pages) {
  const { html, head } = await app.render(p.path);
  if (!html.includes("<h1")) throw new Error(`No <h1> rendered for ${p.path}`);
  await write(join(dist, p.path, "index.html"), page(head, html));
  count++;
}

// Unknown addresses: static hosts serve 404.html with a 404 status.
const notFound = await app.render("/this-page-does-not-exist/");
await write(join(dist, "404.html"), page(notFound.head, notFound.html));

// Private staff area: an empty, non-indexable shell so the address opens on static hosting.
// Nothing is rendered into it at build time; the browser loads the staff app after sign-in.
await write(
  join(dist, "admin", "index.html"),
  page('<title data-pr>Staff area | Namtap Consultancy Inc.</title><meta data-pr name="robots" content="noindex, nofollow">', ""),
);
await write(
  join(dist, "reset-password", "index.html"),
  page('<title data-pr>Reset password | Namtap Consultancy Inc.</title><meta data-pr name="robots" content="noindex, nofollow">', ""),
);

// Old addresses keep working and point search engines at the new page.
for (const r of app.redirects) {
  const to = app.canonical(r.to);
  await write(
    join(dist, r.from, "index.html"),
    `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Page moved</title><link rel="canonical" href="${to}"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${to}"></head><body><p>This page has moved to <a href="${to}">${to}</a>.</p></body></html>`,
  );
}

await write(join(dist, "robots.txt"), app.robotsTxt());
if (app.site.allowIndexing) {
  await write(join(dist, "sitemap.xml"), app.sitemapXml());
  await write(join(dist, "llms.txt"), app.llmsTxt());
}
await rm(join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`Pre-rendered ${count} pages${app.site.allowIndexing ? " with sitemap.xml, robots.txt and llms.txt" : " (non-production: noindex, no sitemap)"}`);
