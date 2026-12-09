import { Navigation } from "../app/components/Navigation";
import { FinalCTA } from "../app/components/FinalCTA";
import { Footer } from "../app/components/Footer";
import { LossCalculatorCard } from "../app/components/LossCalculator";
import { blocks } from "./markdown";
import { Checklist, CopyText } from "./Takeaways";
import { formatDate, posts, postPath, readMinutes, related, BLOG_PATH, type BlogRoute } from "./posts";
import type { Post } from "./types";
import { ui } from "./ui";

export { blogRoute } from "./posts";

/** A blog page: the landing page's bar, the page, the demo form and the footer. */
export function BlogApp({ route }: { route: BlogRoute }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation onBlog />
      <main className="flex-1">
        {route.kind === "index" ? <BlogIndex /> : <BlogPost post={route.post} />}
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

function Crumbs({ post }: { post?: Post }) {
  const link = "transition-colors hover:text-foreground";
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
      <a href="/" className={link}>
        {ui.home}
      </a>
      <span aria-hidden="true" className="mx-2 opacity-50">/</span>
      {post ? (
        <a href={BLOG_PATH} className={link}>
          {ui.title}
        </a>
      ) : (
        <span aria-current="page">{ui.title}</span>
      )}
    </nav>
  );
}

function Meta({ post }: { post: Post }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
      <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
        {ui.categories[post.category]}
      </span>
      <span>{formatDate(post.published)}</span>
      <span aria-hidden="true">·</span>
      <span>{ui.minutes(readMinutes(post))}</span>
      {post.draft && (
        <span className="rounded-full bg-destructive px-2.5 py-0.5 text-xs font-semibold text-white">{ui.draft}</span>
      )}
    </p>
  );
}

function PostCard({ post, small = false }: { post: Post; small?: boolean }) {
  return (
    <a
      href={postPath(post)}
      className="group flex flex-col rounded-3xl border border-border bg-white p-6 transition-shadow duration-200 hover:shadow-[0_24px_60px_-36px_rgba(28,25,23,0.45)] md:p-7"
    >
      <Meta post={post} />
      <h2
        className={`mt-4 leading-[1.15] tracking-[-0.02em] group-hover:text-primary ${
          small ? "text-lg md:text-xl" : "text-xl md:text-2xl"
        }`}
      >
        {post.title}
      </h2>
      {!small && <p className="mt-3 leading-relaxed text-muted-foreground">{post.excerpt}</p>}
      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
        {ui.read}
        <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </a>
  );
}

function BlogIndex() {
  return (
    <section className="w-full px-4 pb-20 pt-28 md:pb-28 md:pt-36">
      <div className="mx-auto max-w-5xl">
        <Crumbs />
        <h1 className="mt-5 text-4xl tracking-[-0.03em] md:text-6xl">{ui.title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{ui.intro}</p>
        {posts.length ? (
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        ) : (
          <p className="mt-12 text-muted-foreground">{ui.empty}</p>
        )}
      </div>
    </section>
  );
}

function BlogPost({ post }: { post: Post }) {
  const more = related(post);
  return (
    <article className="w-full px-4 pb-20 pt-28 md:pb-28 md:pt-36">
      <div className="mx-auto max-w-[44rem]">
        <Crumbs post={post} />
        <div className="mt-6">
          <Meta post={post} />
        </div>
        <h1 className="mt-4 text-[2rem] leading-[1.1] tracking-[-0.03em] md:text-5xl">{post.title}</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          {ui.author}
          {post.updated && (
            <>
              {" · "}
              {ui.updated} {formatDate(post.updated)}
            </>
          )}
        </p>

        <aside className="mt-8 rounded-2xl border border-[#fed7aa] bg-secondary p-5 md:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{ui.summary}</p>
          <ul className="mt-2 space-y-1.5 text-[1.0625rem] leading-relaxed text-secondary-foreground">
            {post.summary.map((point) => (
              <li key={point} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </aside>

        {/* Only the text takes the article styles, so its links and paragraphs
            never restyle the calculator's button and lines. */}
        <div className="mt-4">
          {blocks(post.body).map((b, i) =>
            b.kind === "html" ? (
              <div key={i} className="article" dangerouslySetInnerHTML={{ __html: b.html }} />
            ) : b.kind === "copy" ? (
              <CopyText key={i} title={b.title} text={b.text} sms={b.sms} />
            ) : b.kind === "checklist" ? (
              <Checklist key={i} title={b.title} items={b.items} />
            ) : (
              <div key={i} className="no-print my-10">
                <LossCalculatorCard />
              </div>
            )
          )}
        </div>

        {post.faq.length > 0 && (
          <section className="mt-14" aria-labelledby="faq">
            <h2 id="faq" className="text-2xl tracking-[-0.02em] md:text-3xl">
              {ui.faq}
            </h2>
            <div className="mt-6 divide-y divide-border rounded-2xl border border-border bg-white">
              {post.faq.map((f) => (
                <div key={f.q} className="p-5 md:p-6">
                  <h3 className="font-semibold leading-snug">{f.q}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {more.length > 0 && (
        <section className="no-print mx-auto mt-20 max-w-5xl" aria-labelledby="more">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="more" className="text-2xl tracking-[-0.02em]">
              {ui.more}
            </h2>
            <a href={BLOG_PATH} className="text-sm font-semibold text-primary hover:underline">
              {ui.allPosts}
            </a>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} small />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
