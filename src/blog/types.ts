export type Category = "advice" | "story";

export interface Faq {
  q: string;
  a: string;
}

/**
 * One article. The blog is Macedonian only, so the texts live here and not in
 * the landing dictionaries. The body is Markdown; a line holding only
 * [[calculator]] puts the missed appointments calculator there.
 */
export interface Post {
  slug: string;
  /** The page's heading. */
  title: string;
  /** The <title>, before " | Appointzy". Search words first. */
  seoTitle: string;
  /** Meta description and the social preview text. */
  description: string;
  /** The text on the blog's list of articles. */
  excerpt: string;
  category: Category;
  /** YYYY-MM-DD */
  published: string;
  /** YYYY-MM-DD, only when the article was changed after publishing. */
  updated?: string;
  /**
   * A draft is left out of the built site (page, list, sitemap, feed) and shown
   * only by the dev server or a build with VITE_BLOG_DRAFTS=1.
   */
  draft?: boolean;
  /** The short answer at the top: two or three short points. */
  summary: string[];
  body: string;
  faq: Faq[];
}
