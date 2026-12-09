import type { Post } from "./types";
import { plainText } from "./markdown";
import { BLOG_PATH, ui } from "./ui";
import { missedAppointmentCost } from "./posts/missed-appointment-cost";
import { choosingSoftware } from "./posts/choosing-software";
import { notebookCalendarSoftware } from "./posts/notebook-calendar-software";
import { ivanumStory } from "./posts/ivanum-story";

const ALL: Post[] = [missedAppointmentCost, choosingSoftware, notebookCalendarSoftware, ivanumStory];

/** The dev server always shows drafts; a build only with VITE_BLOG_DRAFTS=1. */
export const showDrafts = import.meta.env.DEV || import.meta.env.VITE_BLOG_DRAFTS === "1";

/** Newest first, drafts left out unless shown. */
export const posts: Post[] = ALL.filter((p) => showDrafts || !p.draft).sort((a, b) =>
  b.published.localeCompare(a.published)
);

export { BLOG_PATH };
export const postPath = (p: Post) => `${BLOG_PATH}${p.slug}/`;

export function findPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

/** About 200 words a minute, never under one. */
export function readMinutes(p: Post): number {
  const words = plainText(`${p.summary.join(" ")} ${p.body} ${p.faq.map((f) => `${f.q} ${f.a}`).join(" ")}`)
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** "9 декември 2026" */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${ui.months[m - 1]} ${y}`;
}

/** Up to n other articles, the same category first. */
export function related(p: Post, n = 3): Post[] {
  const others = posts.filter((o) => o.slug !== p.slug);
  return [...others.filter((o) => o.category === p.category), ...others.filter((o) => o.category !== p.category)].slice(0, n);
}

export type BlogRoute = { kind: "index" } | { kind: "post"; post: Post };

/** What a path under /blog/ shows, or null for any other page. */
export function blogRoute(pathname: string): BlogRoute | null {
  const m = pathname.match(/^\/blog(?:\/([a-z0-9-]+))?\/?$/);
  if (!m) return null;
  if (!m[1]) return { kind: "index" };
  const post = findPost(m[1]);
  return post ? { kind: "post", post } : null;
}
