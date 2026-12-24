import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";
import calendarScreenshot from "../../assets/calendarScreenshot.png";
import carDays from "../../assets/ads/avto-denovi.webp";
import { useT } from "../../i18n";
import { versionPath } from "../ads";
import type { Version } from "../versions";

// Counts up when scrolled into view; jumps straight to the value when the
// visitor prefers reduced motion.
function CountUp({ to, duration = 900 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);

  return <span ref={ref}>{value}</span>;
}

const cardBase =
  "lift flex h-full flex-col rounded-2xl border border-border bg-background p-7";

const introLink =
  "font-medium text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary";

export function Features({ version }: { version: Version | null }) {
  const t = useT().features;
  // A version for an ad speaks to one line of work, so it leaves the cars out.
  const car = version ? null : t.car;
  return (
    <section id="features" className="w-full bg-white px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
            {t.eyebrow}
          </p>
          <h2 className="mt-4 max-w-2xl text-3xl leading-[1.08] tracking-[-0.025em] md:text-5xl">
            {t.title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {t.introBefore}
            {t.introLink && (
              <a
                href="#dental-chart"
                className={introLink}
              >
                {t.introLink}
              </a>
            )}
            {t.introAfter}
            {car && (
              <>
                {car.introBefore}
                <a href="#car-service" className={introLink}>
                  {car.introLink}
                </a>
                {car.introAfter}
              </>
            )}
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* SMS reminders */}
          <Reveal className="md:col-span-2">
            <div className={cardBase}>
              <h3 className="text-lg font-medium">{t.sms.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {t.sms.text}
              </p>
              <div className="mt-6 flex flex-1 flex-col justify-center gap-2.5 rounded-xl bg-muted p-4 md:px-8">
                <div className="chat-bubble chat-bubble-1 max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-4 py-2.5 text-sm shadow-sm">
                  {t.sms.reminder}
                </div>
                {/* No answer from the patient here: the app sends, it does not receive. */}
                <div className="chat-bubble chat-bubble-2 flex items-center gap-1.5 pl-1 text-xs font-medium text-[#15803d]">
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {t.sms.sent}
                </div>
              </div>
            </div>
          </Reveal>

          {/* 9 -> 1 */}
          <Reveal delay={80}>
            <div className={cardBase}>
              <h3 className="text-lg font-medium">{t.stat.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {t.stat.text}
              </p>
              <div className="mt-auto flex items-end justify-center gap-8 pt-8" aria-hidden="true">
                <div className="text-center">
                  <div className="chart-bar mx-auto w-14 rounded-t-xl bg-muted-foreground/25" style={{ height: 112 }} />
                  <div className="mt-3 font-[Manrope] text-3xl font-extrabold text-muted-foreground">
                    <CountUp to={9} />
                  </div>
                  <div className="text-xs text-muted-foreground">{t.stat.without}</div>
                </div>
                <div className="text-center">
                  <div className="chart-bar mx-auto w-14 rounded-t-xl bg-gradient-to-t from-primary to-accent" style={{ height: 14 }} />
                  <div className="mt-3 font-[Manrope] text-3xl font-extrabold text-primary">
                    <CountUp to={1} duration={1200} />
                  </div>
                  <div className="text-xs text-muted-foreground">{t.stat.with}</div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* SMS templates */}
          <Reveal className="md:col-span-2">
            <div className={cardBase}>
              <h3 className="text-lg font-medium">{t.templates.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {t.templates.text}
              </p>
              <div className="mt-6 space-y-3" aria-hidden="true">
                <div className="rounded-xl border border-border bg-white p-4">
                  <div className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">
                    {t.templates.yourTemplate}
                  </div>
                  {/* Text and chips render back to back, so punctuation
                      hugs the chips with no stray spaces. */}
                  <p className="text-sm leading-relaxed">
                    {t.templates.template.map((part, i) =>
                      "variable" in part ? (
                        <span key={i} className="rounded bg-secondary px-1.5 py-0.5 font-medium text-primary">
                          {part.variable}
                        </span>
                      ) : (
                        <span key={i}>{part.text}</span>
                      )
                    )}
                    <span className="caret ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-primary" />
                  </p>
                </div>
                <div className="flex justify-center text-muted-foreground">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 5v14M6 13l6 6 6-6" />
                  </svg>
                </div>
                <div className="rounded-xl bg-muted p-4">
                  <div className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">
                    {t.templates.patientGets}
                  </div>
                  <p className="text-sm leading-relaxed">
                    {t.templates.result}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Works on phone */}
          <Reveal delay={80}>
            <div className={cardBase}>
              <h3 className="text-lg font-medium">{t.phone.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {t.phone.text}
              </p>
              <div className="mx-auto mt-6 w-36 rounded-[1.6rem] border-4 border-foreground/12 bg-white p-2.5 shadow-lg" aria-hidden="true">
                <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-muted-foreground/25" />
                <div className="space-y-1.5">
                  {t.phone.rows.map((row, i) => (
                    <div
                      key={row}
                      className={`rounded-md px-2 py-1.5 text-[10px] leading-tight ${
                        i === 0 ? "bg-secondary text-secondary-foreground" : "bg-muted"
                      }`}
                    >
                      {row}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Calendar */}
          <Reveal className="md:col-span-2">
            <div className={cardBase}>
              <h3 className="text-lg font-medium">{t.calendar.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {t.calendar.text}
              </p>
              <div className="mt-6 overflow-hidden rounded-xl border border-border shadow-sm">
                <img
                  src={calendarScreenshot}
                  alt={t.calendar.alt}
                  width={1607}
                  height={797}
                  loading="lazy"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </Reveal>

          {/* Recurring visits */}
          <Reveal delay={80}>
            <div className={cardBase}>
              <h3 className="text-lg font-medium">{t.recurring.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {t.recurring.text}
              </p>
              <div className="mt-6 flex flex-wrap gap-2" aria-hidden="true">
                {t.recurring.dates.map((d, i) => (
                  <span
                    key={d}
                    className={`rounded-full px-3 py-1.5 text-sm ${
                      i < 3
                        ? "bg-secondary text-secondary-foreground"
                        : "border border-border bg-white text-muted-foreground"
                    }`}
                  >
                    {i < 3 ? "✓ " : ""}
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Patient records */}
          <Reveal className="md:col-span-2">
            <div className={cardBase}>
              <h3 className="text-lg font-medium">{t.records.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {t.records.text}
              </p>
              <div className="mt-6 rounded-xl bg-muted p-4" aria-hidden="true">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-xs font-semibold text-white">
                    {t.records.initials}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-medium">{t.records.patient}</div>
                    <div className="text-xs text-muted-foreground">{t.records.lastVisit}</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  {t.records.images.map((label) => (
                    <div key={label} className="w-20 shrink-0">
                      <div className="relative h-16 overflow-hidden rounded-lg bg-foreground/80">
                        <div className="absolute inset-x-2 bottom-1 top-3 rounded-t-full bg-white/15" />
                      </div>
                      <div className="mt-1 text-[10px] text-muted-foreground">{label}</div>
                    </div>
                  ))}
                  <div className="min-w-0 flex-1 space-y-1.5">
                    {t.records.visits.map((v) => (
                      <div key={v} className="truncate rounded-md bg-white px-2 py-1 text-[11px]">
                        {v}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Branding */}
          <Reveal delay={80}>
            <div className={cardBase}>
              <h3 className="text-lg font-medium">{t.branding.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {t.branding.text}
              </p>
              <div
                className="mt-6 overflow-hidden rounded-xl border border-border bg-white shadow-sm"
                aria-hidden="true"
              >
                <div className="flex items-center bg-gradient-to-r from-primary to-accent px-3 py-2.5">
                  <span className="rounded bg-white/95 px-2 py-1 text-[10px] font-semibold tracking-wide text-primary">
                    {t.branding.logo}
                  </span>
                </div>
                <div className="space-y-2 p-3">
                  <div className="h-2 w-2/3 rounded-full bg-muted" />
                  <div className="h-2 w-1/2 rounded-full bg-muted" />
                  <div className="flex items-center gap-2 pt-2">
                    {[
                      { c: "#c2410c", on: true },
                      { c: "#0f766e", on: false },
                      { c: "#1d4ed8", on: false },
                      { c: "#7e22ce", on: false },
                    ].map(({ c, on }) => (
                      <span
                        key={c}
                        style={{ backgroundColor: c }}
                        className={`h-5 w-5 rounded-full ${
                          on ? "ring-2 ring-foreground/30 ring-offset-2" : ""
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Car services */}
          {car && (
            <Reveal className="md:col-span-3">
              <div
                id="car-service"
                className="lift grid scroll-mt-26 gap-x-12 gap-y-6 rounded-2xl border border-border bg-background p-7 md:scroll-mt-28 md:grid-cols-2 md:grid-rows-[auto_1fr] md:p-10"
              >
                <div>
                  <p className="text-sm font-medium text-primary">{car.eyebrow}</p>
                  <h3 className="mt-2 font-[Manrope] text-2xl font-extrabold leading-tight tracking-[-0.02em] md:text-3xl">
                    {car.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{car.text}</p>
                </div>
                {/* Under the question on a phone, beside all of it from a tablet up. */}
                <div className="-mx-3 self-center overflow-hidden rounded-xl border border-border bg-white shadow-sm md:col-start-2 md:row-span-2 md:row-start-1 md:mx-0">
                  <img
                    src={carDays}
                    alt={car.alt}
                    width={1100}
                    height={976}
                    loading="lazy"
                    className="h-auto w-full"
                  />
                </div>
                <div>
                  <dl className="space-y-4">
                    {car.points.map((point) => (
                      <div key={point.title} className="border-l-2 border-primary/40 pl-4">
                        <dt className="font-medium">{point.title}</dt>
                        <dd className="mt-0.5 leading-relaxed text-muted-foreground">{point.text}</dd>
                      </div>
                    ))}
                  </dl>
                  {car.page && (
                    <a
                      href={versionPath("avtoservisi")}
                      className="group mt-5 inline-flex min-h-11 items-center gap-2 font-medium text-primary"
                    >
                      <span className="underline decoration-primary/30 underline-offset-4 transition-colors group-hover:decoration-primary">
                        {car.page}
                      </span>
                      <span aria-hidden="true">→</span>
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          )}

          {/* Supplier invoices — deliberately the quietest block: the page is
              about scheduling, this is a secondary capability. */}
          <Reveal className="md:col-span-3">
            <div className="rounded-2xl border border-border bg-muted/40 p-6 md:flex md:items-center md:justify-between md:gap-8">
              <div className="md:max-w-xl">
                <h3 className="text-base font-medium">{t.invoices.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {t.invoices.text}
                </p>
              </div>
              <div
                className="mt-4 shrink-0 rounded-xl border border-border bg-white px-4 py-3 text-sm md:mt-0 md:w-56"
                aria-hidden="true"
              >
                <div className="flex justify-between text-muted-foreground">
                  <span>{t.invoices.net}</span>
                  <span>{t.invoices.amounts[0]}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>{t.invoices.vat}</span>
                  <span>{t.invoices.amounts[1]}</span>
                </div>
                <div className="mt-1 flex justify-between border-t border-border pt-1 font-medium">
                  <span>{t.invoices.total}</span>
                  <span>{t.invoices.amounts[2]}</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
