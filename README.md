
  # Mobile-First Landing Page

  This is a code bundle for Mobile-First Landing Page. The original project is available at https://www.figma.com/design/W6RhRH0hKJU9EnxsvcBB8J/Mobile-First-Landing-Page.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

  ## Blog

  Articles are in Macedonian only, at `/blog/` and `/blog/<slug>/`.

  * Each article is one file in `src/blog/posts/`, listed in `src/blog/posts.ts`. The body is Markdown; a line with only `[[calculator]]` puts the missed appointments calculator there.
  * Every article needs its social image in `public/blog/og/<slug>.png` (1200 × 630), or the build stops.
  * `draft: true` keeps an article off the built site (page, list, sitemap, feed). The dev server shows drafts with a red label; a build shows them only with `VITE_BLOG_DRAFTS=1`, so never deploy such a build.
  * `npm run build` prerenders every article, adds them to `sitemap.xml` and writes `blog/rss.xml`. It stops on a link to an article that is not built.
  