import { FormLink, formAnchor, HERO_FORM } from "./FormLink";
import { LeadForm } from "./LeadForm";
import { PhoneDemo } from "./PhoneDemo";
import { ScreenDemo } from "./ScreenDemo";
import { useT } from "../../i18n";
import type { Version } from "../versions";

export function Hero({ version }: { version: Version | null }) {
  const all = useT();
  const t = all.hero;
  const clients = t.clients;
  // Драган from Vesna Dent, the first of the page's testimonials, or the
  // client of the ad's own line of work.
  const quote = version?.quote ?? all.proof.quotes[0];
  const logo = "logo" in quote ? quote.logo : undefined;
  const showClients = version?.showClients ?? true;
  const picture = ("photo" in quote ? quote.photo : undefined) ?? logo;
  return (
    <section id="hero" className="grain relative bg-ink text-ink-fg">
      {/* Ambient light: two slow-drifting colour fields + a fine grid. The light
          is clipped here and never on the section: a box that hides its overflow
          still scrolls inside when a link jumps to the form in it, and then the
          title stays above the top of the page with no way back. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="aurora-a absolute -right-40 -top-56 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(234,88,12,0.45),transparent_65%)] blur-3xl" />
        <div className="aurora-b absolute -bottom-64 -left-48 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(251,146,60,0.28),transparent_65%)] blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_50%_0%,#000_35%,transparent_78%)]" />
      </div>

      {/* pt matches the height the fixed nav used to occupy in flow */}
      <div className={`relative mx-auto max-w-6xl px-4 pt-24 md:pt-32 ${showClients ? "pb-16 md:pb-24" : "pb-28 md:pb-36"}`}>
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="rise mb-5 flex flex-wrap gap-2" style={{ "--d": "60ms" } as React.CSSProperties}>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium text-ink-fg backdrop-blur-sm">
                {t.badgeAudience}
              </span>
              <span className="rounded-full border border-flame/25 bg-flame/10 px-3 py-1 text-sm text-flame backdrop-blur-sm">
                {t.badgeTrial}
              </span>
            </div>

            <h1
              className="rise text-[2rem] leading-[1.05] tracking-[-0.035em] md:text-5xl lg:text-[3.1rem]"
              style={{ "--d": "140ms" } as React.CSSProperties}
            >
              {t.titleBefore}
              <br />
              <span className="bg-gradient-to-r from-[#fdba74] via-[#fb923c] to-[#f97316] bg-clip-text text-transparent">
                {t.titleHighlight}
              </span>
              {t.titleAfter}
            </h1>

            <p
              className="rise mt-5 max-w-md text-lg leading-relaxed text-ink-muted"
              style={{ "--d": "230ms" } as React.CSSProperties}
            >
              {t.subtitle}
            </p>

            {/* Phones and tablets: the form is further down, after the app and
                Драган's word, so the way to it is on the first screen. */}
            <div className="rise mt-6 lg:hidden" style={{ "--d": "290ms" } as React.CSSProperties}>
              <FormLink
                to={HERO_FORM}
                className="flex h-13 w-full max-w-md items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ea580c] to-[#f97316] font-semibold text-white shadow-[0_10px_30px_-10px_rgba(234,88,12,0.8)] transition-transform duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-flame/30 active:scale-[0.98]"
              >
                {all.form.submit}
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </FormLink>
            </div>

            <p className="rise mt-4 text-sm text-ink-muted" style={{ "--d": "320ms" } as React.CSSProperties}>
              {t.clientsBefore}
              <span className="font-semibold text-ink-fg">{t.clientsCount}</span>
              {t.clientsAfter}
            </p>
          </div>

          {/* The product, before anything is asked */}
          <div className={`hero-demo rise lg:pl-4${version ? " hero-demo-top" : ""}`} style={{ "--d": "300ms" } as React.CSSProperties}>
            {version ? <ScreenDemo screens={version.screens} ring={version.ring} steps={version.steps} /> : <PhoneDemo />}
          </div>

          {/* Someone who uses it, in their own words */}
          <figure
            className="hero-proof rise max-w-xl rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm"
            style={{ "--d": "380ms" } as React.CSSProperties}
          >
            <blockquote className="text-[0.95rem] leading-relaxed text-ink-fg">
              {all.proof.quoteOpen}
              {quote.text}
              {all.proof.quoteClose}
            </blockquote>
            <figcaption className="mt-4 flex items-center gap-3">
              {picture && version?.wideLogo ? (
                <span className="h-12 w-28 shrink-0 overflow-hidden rounded-lg ring-2 ring-flame/40">
                  {/* Closer in: the logo has a wide empty margin of its own. */}
                  <img src={picture} alt="" width={112} height={48} className="h-full w-full scale-[1.35] object-cover" />
                </span>
              ) : picture ? (
                <img
                  src={picture}
                  alt=""
                  width={44}
                  height={44}
                  className={`h-11 w-11 shrink-0 rounded-full ring-2 ring-flame/40 ${
                    logo ? "bg-white object-contain p-1.5" : "object-cover"
                  }`}
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent font-[Manrope] text-base font-extrabold text-white"
                >
                  {quote.name.charAt(0)}
                </span>
              )}
              <span className="text-sm leading-snug">
                <span className="block font-semibold text-ink-fg">{quote.name}</span>
                <span className="block text-ink-muted">{quote.role}</span>
              </span>
            </figcaption>
          </figure>

          <div id={HERO_FORM} className={`hero-form rise max-w-xl ${formAnchor}`} style={{ "--d": "450ms" } as React.CSSProperties}>
            <LeadForm practiceType={version?.practiceType} />
          </div>
        </div>

        {/* Real practices already using it */}
        {showClients && (
        <div className="mt-20 md:mt-24">
          <p className="text-center text-sm text-white/40">{t.clientsLabel}</p>
          <div className="marquee-mask mt-5 overflow-hidden">
            <div className="marquee-track flex gap-10">
              {[...clients, ...clients].map((name, i) => (
                <span
                  key={`${name}-${i}`}
                  className="whitespace-nowrap text-lg text-white/55"
                  aria-hidden={i >= clients.length ? "true" : undefined}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
        )}
      </div>

      {/* Fade into the light body */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background"
      />
    </section>
  );
}
