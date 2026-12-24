import { useEffect, useState } from "react";
import logoImage from "../../assets/logoTrimmed.png";
import { LANGS, useLang, useT } from "../../i18n";
import { FormLink } from "./FormLink";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { BLOG_PATH, ui as blogUi } from "../../blog/ui";

/**
 * On the landing page the bar starts transparent over the dark hero. The blog
 * has no dark hero, so there it is light from the start, and it has no
 * language switch, since the articles are in Macedonian only. The logo leads
 * to `home`, the version of the page an ad's visitor is on, else to the page.
 */
export function Navigation({ onBlog = false, home }: { onBlog?: boolean; home?: string }) {
  const t = useT();
  const lang = useLang();
  // Starts transparent over the dark hero, turns into a light bar on scroll.
  // Initial state matches on server and client so hydration is clean.
  const [scrolled, setScrolled] = useState(false);
  const light = scrolled || onBlog;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 w-full px-4 transition-all duration-300 ${
        light
          ? "border-b border-border bg-background/85 py-2.5 backdrop-blur-md"
          : "border-b border-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <a href={home ?? LANGS[lang].path} className="flex shrink-0 items-center">
          <img
            src={logoImage}
            alt="Appointzy"
            width={385}
            height={49}
            className="h-[19px] w-auto transition-all duration-300 max-[374px]:h-[17px] max-[359px]:h-[14px] md:h-[26px]"
          />
        </a>
        <div className="flex shrink-0 items-center gap-2">
          {/* Phones have no room beside the switch and the button; the footer links it there. */}
          {lang === "mk" && (
            <a
              href={BLOG_PATH}
              aria-current={onBlog ? "page" : undefined}
              className={`hidden h-9 items-center rounded-lg px-2.5 text-xs font-medium transition-colors duration-300 focus:outline-none focus-visible:ring-2 sm:flex ${
                light
                  ? `${onBlog ? "text-foreground" : "text-foreground/70"} hover:text-foreground focus-visible:ring-foreground/30`
                  : "text-white/80 hover:text-white focus-visible:ring-white/40"
              }`}
            >
              {blogUi.nav}
            </a>
          )}
          {!onBlog && <LanguageSwitcher overDark={!light} />}
          <FormLink
            className={`flex h-9 shrink-0 items-center rounded-lg px-3.5 text-xs font-medium transition-all max-[359px]:px-2.5 duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.98] ${
              light
                ? "bg-foreground text-background hover:bg-foreground/85 focus-visible:ring-foreground/40"
                : "border border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 focus-visible:ring-white/40"
            }`}
          >
            <span className="sm:hidden">{t.nav.ctaShort}</span>
            <span className="hidden sm:inline">{t.form.submit}</span>
          </FormLink>
        </div>
      </div>
    </nav>
  );
}
