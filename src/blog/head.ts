import { SITE } from "../i18n";
import { BLOG_PATH, postPath, posts } from "./posts";
import type { Post } from "./types";
import { ui } from "./ui";

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const ORG = `${SITE}/#organization`;
const BLOG_URL = SITE + BLOG_PATH;
const FEED = `${SITE}${BLOG_PATH}rss.xml`;

/** Each article's social image, made beside its text (public/blog/og). */
export const ogImage = (p: Post) => `${SITE}${BLOG_PATH}og/${p.slug}.png`;

const organization = {
  "@type": "Organization",
  "@id": ORG,
  name: "Appointzy",
  url: `${SITE}/`,
  logo: `${SITE}/apple-touch-icon.png`,
  sameAs: ["https://www.instagram.com/appointzy.app"],
};

function tags(o: {
  title: string;
  description: string;
  url: string;
  image: string;
  type: "website" | "article";
  published?: string;
  modified?: string;
  schema: object;
}): string {
  return [
    `<title>${escape(o.title)}</title>`,
    `<meta name="description" content="${escape(o.description)}" />`,
    `<link rel="canonical" href="${o.url}" />`,
    `<link rel="alternate" type="application/rss+xml" title="Appointzy ${escape(ui.title)}" href="${FEED}" />`,
    `<meta property="og:type" content="${o.type}" />`,
    `<meta property="og:site_name" content="Appointzy" />`,
    `<meta property="og:url" content="${o.url}" />`,
    `<meta property="og:title" content="${escape(o.title)}" />`,
    `<meta property="og:description" content="${escape(o.description)}" />`,
    `<meta property="og:image" content="${o.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="mk_MK" />`,
    ...(o.published ? [`<meta property="article:published_time" content="${o.published}" />`] : []),
    ...(o.modified ? [`<meta property="article:modified_time" content="${o.modified}" />`] : []),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(o.title)}" />`,
    `<meta name="twitter:description" content="${escape(o.description)}" />`,
    `<meta name="twitter:image" content="${o.image}" />`,
    // "<" is escaped so no text can close the script tag early.
    `<script type="application/ld+json">${JSON.stringify(o.schema).replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
}

export function blogIndexHead(): string {
  return tags({
    title: ui.seoTitle,
    description: ui.description,
    url: BLOG_URL,
    image: `${SITE}/og.png`,
    type: "website",
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        organization,
        {
          "@type": "Blog",
          "@id": `${BLOG_URL}#blog`,
          name: `Appointzy ${ui.title}`,
          url: BLOG_URL,
          description: ui.description,
          inLanguage: "mk",
          publisher: { "@id": ORG },
          blogPost: posts.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: SITE + postPath(p),
            datePublished: p.published,
          })),
        },
      ],
    },
  });
}

export function postHead(p: Post): string {
  const url = SITE + postPath(p);
  const modified = p.updated ?? p.published;
  return tags({
    title: `${p.seoTitle} | Appointzy`,
    description: p.description,
    url,
    image: ogImage(p),
    type: "article",
    published: p.published,
    modified,
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        organization,
        {
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          headline: p.title,
          description: p.description,
          abstract: p.summary.join(" "),
          url,
          mainEntityOfPage: url,
          image: ogImage(p),
          datePublished: p.published,
          dateModified: modified,
          inLanguage: "mk",
          articleSection: ui.categories[p.category],
          author: { "@id": ORG },
          publisher: { "@id": ORG },
          isPartOf: { "@id": `${BLOG_URL}#blog` },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: ui.home, item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: ui.title, item: BLOG_URL },
            { "@type": "ListItem", position: 3, name: p.title, item: url },
          ],
        },
        ...(p.faq.length
          ? [
              {
                "@type": "FAQPage",
                "@id": `${url}#faq`,
                inLanguage: "mk",
                mainEntity: p.faq.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              },
            ]
          : []),
      ],
    },
  });
}

const xml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const rfc822 = (iso: string) => new Date(`${iso}T08:00:00Z`).toUTCString();

/** The blog's RSS feed. */
export function rss(): string {
  const items = posts
    .map(
      (p) => `    <item>
      <title>${xml(p.title)}</title>
      <link>${SITE + postPath(p)}</link>
      <guid isPermaLink="true">${SITE + postPath(p)}</guid>
      <pubDate>${rfc822(p.published)}</pubDate>
      <category>${xml(ui.categories[p.category])}</category>
      <description>${xml(p.excerpt)}</description>
    </item>`
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Appointzy ${xml(ui.title)}</title>
    <link>${BLOG_URL}</link>
    <description>${xml(ui.description)}</description>
    <language>mk</language>
    <atom:link href="${FEED}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}

/** The blog's lines for sitemap.xml. */
export function sitemapUrls(): string {
  const newest = posts.reduce((d, p) => ((p.updated ?? p.published) > d ? p.updated ?? p.published : d), "");
  const url = (loc: string, lastmod: string, priority: string) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${priority}</priority>
  </url>`;
  return [
    ...(newest ? [url(BLOG_URL, newest, "0.7")] : []),
    ...posts.map((p) => url(SITE + postPath(p), p.updated ?? p.published, "0.6")),
  ].join("\n");
}
