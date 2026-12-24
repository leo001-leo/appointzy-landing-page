import readyScreen from "../../assets/ads/avto-gotovo.webp";
import { Reveal } from "./Reveal";

// Only on the version for car services (versions.ts), in Macedonian, in place
// of the sections about practices and patients. Each line is something the
// program does today for a car service that plans by days.
const POINTS = [
  {
    title: "СМС пред сервисот",
    text: "Вечерта пред терминот клиентот добива порака дека утре ја носи колата. Дигалката поретко стои празна.",
  },
  {
    title: "Делови",
    text: "Црвен знак кај возилото значи дека деловите се чекаат, зелен дека стигнале. Го менувате со еден допир.",
  },
  {
    title: "Историја по возило",
    text: "По таблица гледате што е работено на секоја кола и кога, и ако клиентот има повеќе возила.",
  },
];

export function CarService() {
  return (
    <section className="w-full bg-background px-4 py-16 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">Од прием до готово</p>
            <h2 className="mt-4 text-3xl leading-[1.08] tracking-[-0.025em] md:text-5xl">
              Помалку повици, помалку прашања
            </h2>
          </Reveal>
          <Reveal stagger className="mt-8 space-y-6">
            {POINTS.map((point) => (
              <div key={point.title} className="border-l-2 border-primary/40 pl-4">
                <h3 className="text-lg font-medium">{point.title}</h3>
                <p className="mt-1 leading-relaxed text-muted-foreground">{point.text}</p>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal variant="right" delay={100}>
          <figure className="mx-auto max-w-sm">
            <img
              src={readyScreen}
              alt="Прозорец во Appointzy кога работата е готова: порака до клиентот дека може да го подигне возилото, со копче Испрати SMS и затвори"
              width={760}
              height={802}
              loading="lazy"
              className="block h-auto w-full drop-shadow-[0_24px_50px_rgba(28,25,23,0.28)]"
            />
            <figcaption className="mt-5 text-center leading-relaxed text-muted-foreground">
              Кога колата е готова, пораката веќе е напишана. Вие само притискате испрати.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
