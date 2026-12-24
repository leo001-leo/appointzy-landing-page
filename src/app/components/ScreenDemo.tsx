import type { Version } from "../versions";

/**
 * The hero's picture on a version of the page for an ad: the same screen of
 * the app as on the ad, wide enough to read on a phone, with three short lines
 * under it. The ordinary page has PhoneDemo here.
 */
export function ScreenDemo({ screens, ring, steps }: Pick<Version, "screens" | "ring" | "steps">) {
  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute -inset-6 rounded-[3rem] bg-[radial-gradient(circle_at_50%_45%,rgba(234,88,12,0.35),transparent_70%)] blur-2xl"
        />
        <div className="relative space-y-2.5">
          {screens.map((screen, i) => (
            <div
              key={screen.src}
              className="relative overflow-hidden rounded-2xl bg-white shadow-[0_40px_90px_-30px_rgba(0,0,0,0.95)] ring-1 ring-white/15"
            >
              <img src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} className="block h-auto w-full" />
              {i === 0 && ring && (
                <span
                  aria-hidden="true"
                  className="absolute rounded-full ring-[3px] ring-flame"
                  style={{
                    left: `${ring.left}%`,
                    top: `${ring.top}%`,
                    width: `${ring.width}%`,
                    height: `${ring.height}%`,
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <ol className="mt-6 space-y-3 text-sm leading-snug sm:text-base">
        {steps.map((step, i) => (
          <li key={step} className="flex items-start gap-2.5 text-ink-fg">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-flame/15 text-xs font-semibold text-flame">
              {i + 1}
            </span>
            <span className="pt-0.5">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
