import type { AnchorHTMLAttributes, MouseEvent } from "react";

/** The page's two forms: in the hero, and in the closing section (the blog has only the closing one). */
export const HERO_FORM = "form";
export const CTA_FORM = "cta-form";

// Clear of the fixed bar when a link lands on the form.
export const formAnchor = "scroll-mt-18 md:scroll-mt-24";

/**
 * A link to the form. The page is long and has a form at each end, so a click
 * goes to whichever is nearer, and to the fields themselves rather than the
 * text above them. Only the address changes; the browser does the scrolling,
 * so no box around a form may hide its overflow (see the hero). The address is
 * cleaned right after, or a reload would open the page at the form.
 * Focus stays out of the fields: it would open the keyboard on a phone and
 * count as a started form. Without JavaScript the link goes to `to`.
 */
export function FormLink({
  to = CTA_FORM,
  ...props
}: { to?: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick">) {
  function aim(e: MouseEvent<HTMLAnchorElement>) {
    const middle = window.innerHeight / 2;
    let best = Infinity;
    for (const id of [HERO_FORM, CTA_FORM]) {
      const box = document.getElementById(id)?.getBoundingClientRect();
      if (!box) continue;
      const away = Math.abs(box.top + box.height / 2 - middle);
      if (away < best) {
        best = away;
        e.currentTarget.href = `#${id}`;
      }
    }
    window.addEventListener(
      "hashchange",
      () => window.history.replaceState(null, "", window.location.pathname + window.location.search),
      { once: true }
    );
  }
  return <a {...props} href={`#${to}`} onClick={aim} />;
}
