import { useEffect, useState } from "react";
import { useT } from "../../i18n";
import { FormLink } from "./FormLink";

// Mobile-only bottom bar: appears once the hero form scrolls out of view,
// hides again while the closing CTA form is on screen.
export function StickyCTA() {
  const t = useT().form;
  const [heroGone, setHeroGone] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    const cta = document.getElementById("cta");
    if (!hero || !cta) return;

    const heroObserver = new IntersectionObserver(
      ([entry]) => setHeroGone(!entry.isIntersecting),
      { threshold: 0 }
    );
    const ctaObserver = new IntersectionObserver(
      ([entry]) => setCtaVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    heroObserver.observe(hero);
    ctaObserver.observe(cta);
    return () => {
      heroObserver.disconnect();
      ctaObserver.disconnect();
    };
  }, []);

  const show = heroGone && !ctaVisible;

  // Hidden means invisible too, not only slid down by its own height: iOS
  // Safari's floating address bar puts bottom: 0 above the screen edge and
  // then shows the page below it, so a slid-out bar peeked out under the bar.
  // Visibility flips after the slide, so the slide out still animates.
  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/90 p-3 backdrop-blur-md transition-[translate,visibility] duration-300 md:hidden ${
        show ? "visible translate-y-0" : "invisible translate-y-full"
      }`}
    >
      <FormLink
        tabIndex={show ? 0 : -1}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ea580c] to-[#f97316] font-semibold text-white shadow-[0_10px_30px_-10px_rgba(234,88,12,0.8)] transition-transform duration-200 active:scale-[0.98]"
      >
        {t.submit}
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </FormLink>
    </div>
  );
}
