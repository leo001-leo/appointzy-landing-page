// Bakes the rendered React output into one HTML page per page: one per
// language (dist/index.html for Macedonian, dist/en/index.html for English),
// one per version for the visitors of an ad (dist/avtoservisi/index.html), and the blog's (dist/blog/index.html and one per article), so crawlers and
// social scrapers receive real content instead of an empty root. Then adds the
// blog to sitemap.xml and writes its RSS feed.
// Run after both the client build and the SSR build (see package.json).
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const DIST = "dist";
const SSR_DIR = ".ssr-build";
const INDEX = join(DIST, "index.html");
const ASSET_DIR = join(DIST, "assets");

// Vite emits the SSR entry as .ssr-build/entry-server.js normally, but when a
// deploy tool injects extra plugins it can end up hashed under an assets/
// subfolder instead. Find it wherever it landed rather than hardcoding a path.
function findEntry(dir) {
  if (!existsSync(dir)) return null;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      const hit = findEntry(full);
      if (hit) return hit;
    } else if (/^entry-server.*\.(js|mjs)$/.test(name)) {
      return full;
    }
  }
  return null;
}

function fail(message) {
  console.error(`prerender: ${message}`);
  process.exit(1);
}

const entryPath = findEntry(SSR_DIR);
if (!entryPath) fail(`could not find an entry-server bundle under ${SSR_DIR}/. Did the SSR build run?`);

const { pages, blogFeed, blogSitemap, blogImages } = await import(pathToFileURL(entryPath).href);
if (!Array.isArray(pages) || typeof blogFeed !== "function" || typeof blogSitemap !== "function" || !Array.isArray(blogImages)) {
  fail(`${entryPath} does not export pages, blogFeed, blogSitemap and blogImages`);
}

// The SSR build hashes assets independently of the client build. Remap any
// reference that does not exist in dist to the real client-built file.
const assetFiles = existsSync(ASSET_DIR) ? readdirSync(ASSET_DIR) : [];
function remapAssets(markup) {
  const unresolved = [];
  const out = markup.replace(/\/assets\/([^"'\s)]+)/g, (full, file) => {
    if (assetFiles.includes(file)) return full;
    const match = file.match(/^(.*?)-[A-Za-z0-9_-]+(\.[A-Za-z0-9]+)$/);
    if (match) {
      const [, base, ext] = match;
      const hit = assetFiles.find((f) =>
        new RegExp(`^${base}-[A-Za-z0-9_-]+${ext.replace(".", "\\.")}$`).test(f)
      );
      if (hit) return `/assets/${hit}`;
    }
    unresolved.push(file);
    return full;
  });
  if (unresolved.length) fail(`unresolved asset references: ${unresolved.join(", ")}`);
  return out;
}

const template = readFileSync(INDEX, "utf8");
const ROOT = '<div id="root"></div>';
const HEAD = /<!--app-head-->[\s\S]*?<!--\/app-head-->/;
const LANG_ATTR = /<html lang="[^"]*">/;
const FIRST = "<!--app-first-->";
const ROBOTS = /<meta name="robots" content="[^"]*" \/>/;
if (!template.includes(ROOT)) fail("could not find the root placeholder in dist/index.html");
if (!HEAD.test(template)) fail("could not find the <!--app-head--> block in dist/index.html");
if (!template.includes(FIRST)) fail("could not find <!--app-first--> in dist/index.html");
if (!ROBOTS.test(template)) fail("could not find the robots tag in dist/index.html");
if (!LANG_ATTR.test(template)) fail('could not find <html lang="..."> in dist/index.html');

const known = new Set(pages.map((p) => p.path));
const blogLinks = [];

for (const page of pages) {
  const markup = remapAssets(page.render());
  // Replacer functions, so a "$" in the content is never read as a pattern.
  const html = template
    .replace(LANG_ATTR, () => `<html lang="${page.htmlLang}">`)
    .replace(FIRST, () => page.first?.() ?? "")
    .replace(ROBOTS, (tag) => (page.hidden ? '<meta name="robots" content="noindex, follow" />' : tag))
    .replace(HEAD, () => page.head())
    .replace(ROOT, () => `<div id="root">${markup}</div>`);

  for (const [, href] of markup.matchAll(/href="(\/blog\/[^"#?]*)/g)) blogLinks.push([page.path, href]);

  const dir = join(DIST, ...page.path.split("/").filter(Boolean));
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "index.html");
  writeFileSync(file, html);
  console.log(`prerender: ${page.path} → ${file} (${markup.length} chars)`);
}

// A link to an article that is not built (a draft, a typo) would be a 404.
const broken = blogLinks.filter(([, href]) => !known.has(href.endsWith("/") ? href : `${href}/`) && !href.endsWith(".xml"));
if (broken.length) fail(`links to blog pages that are not built: ${broken.map(([from, to]) => `${from} → ${to}`).join(", ")}`);

// Every article needs its social image beside it (public/blog/og/<slug>.png).
const missing = blogImages.filter((img) => !existsSync(join(DIST, ...img.split("/").filter(Boolean))));
if (missing.length) fail(`missing article images: ${missing.join(", ")}`);

const SITEMAP = join(DIST, "sitemap.xml");
const sitemap = readFileSync(SITEMAP, "utf8");
if (!sitemap.includes("</urlset>")) fail("could not find </urlset> in dist/sitemap.xml");
writeFileSync(SITEMAP, sitemap.replace("</urlset>", () => `${blogSitemap()}\n</urlset>`));
mkdirSync(join(DIST, "blog"), { recursive: true });
writeFileSync(join(DIST, "blog", "rss.xml"), blogFeed());
console.log("prerender: blog added to sitemap.xml, feed at dist/blog/rss.xml");
