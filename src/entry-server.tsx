import { renderToString } from "react-dom/server";
import App from "./app/App.tsx";
import { LANGS, LangProvider, type Lang } from "./i18n";
import { head } from "./i18n/head";
import { BlogApp } from "./blog/BlogApp";
import { blogIndexHead, postHead, rss, sitemapUrls } from "./blog/head";
import { BLOG_PATH, postPath, posts, type BlogRoute } from "./blog/posts";

// Used only at build time by scripts/prerender.mjs to bake every page into
// HTML, so crawlers get real content instead of an empty <div>.
export { head };
export const langs = Object.keys(LANGS) as Lang[];
export const paths = Object.fromEntries(langs.map((l) => [l, LANGS[l].path]));
export const htmlLangs = Object.fromEntries(langs.map((l) => [l, LANGS[l].htmlLang]));

export function render(lang: Lang) {
  return renderToString(
    <LangProvider lang={lang}>
      <App />
    </LangProvider>
  );
}

const blogPage = (route: BlogRoute) =>
  renderToString(
    <LangProvider lang="mk">
      <BlogApp route={route} />
    </LangProvider>
  );

/** Every page the build writes: a path, its language, its body and its head. */
export const pages = [
  ...langs.map((l) => ({
    path: LANGS[l].path,
    htmlLang: LANGS[l].htmlLang,
    render: () => render(l),
    head: () => head(l),
  })),
  {
    path: BLOG_PATH,
    htmlLang: "mk",
    render: () => blogPage({ kind: "index" }),
    head: blogIndexHead,
  },
  ...posts.map((post) => ({
    path: postPath(post),
    htmlLang: "mk",
    render: () => blogPage({ kind: "post", post }),
    head: () => postHead(post),
  })),
];

/** What the blog adds besides its pages: the feed, its sitemap lines and the social images it expects. */
export const blogFeed = rss;
export const blogSitemap = sitemapUrls;
export const blogImages = posts.map((p) => `${BLOG_PATH}og/${p.slug}.png`);
