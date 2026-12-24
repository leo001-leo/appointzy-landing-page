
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

  ## Versions of the page for Meta ads

  Someone who taps an ad sees the page go on where that ad stopped: its title, its screen of the app, a client of the same line of work and the form with the type chosen.

  * The ad's name comes in the link (`utm_campaign={{ad.name}}`). `src/app/ads.ts` lists which version each ad gets. **A new ad needs its line there**, or its visitors see the ordinary page.
  * The versions (texts, screens, quote, sections) are in `src/app/versions.ts`, in Macedonian only. The build makes a page of each (`/avtoservisi/`, `/ordinacii/`, `/fizioterapija/`, `/zaben-karton/`), kept out of search engines.
  * A small script in the head of `/` sends the visitor there before anything is drawn and before the Meta Pixel, so a visit counts once. The dev server has no such script: open the version's own address there.
  * The pixel also gets `FormSeen` once a form is on the screen, next to `FormStart`, `NotOwner` and `Lead`.
