import { mk, type Dict } from "../i18n/mk";
import avtoDenovi from "../assets/ads/avto-denovi.webp";
import nedela from "../assets/ads/nedela.webp";
import terapii from "../assets/ads/terapii.webp";
import zab26 from "../assets/ads/zab-26.webp";
import zab26Stavki from "../assets/ads/zab-26-stavki.webp";
import { versionPath, type VersionId } from "./ads";

type Quote = Dict["proof"]["quotes"][number];

export type SectionId =
  | "carService"
  | "proof"
  | "features"
  | "assistant"
  | "calculator"
  | "migration"
  | "problem"
  | "how"
  | "dental"
  | "faq";

/** The sections between the hero and the closing form, in the page's own order. */
export const DEFAULT_SECTIONS: SectionId[] = [
  "proof",
  "features",
  "assistant",
  "calculator",
  "migration",
  "problem",
  "how",
  "dental",
  "faq",
];

/**
 * The landing page for the visitors of one ad (ads.ts says which): it goes on
 * where the ad stopped, with the same words, the same screen of the app and a
 * client of the same line of work. Macedonian only, as the ads. Everything not
 * said here is the ordinary page.
 */
export interface Version {
  id: VersionId;
  path: string;
  /** The page's texts, the Macedonian ones with this version's own on top. */
  dict: Dict;
  title: string;
  description: string;
  /** Real screens of the app with invented names, the ones on the ad. */
  screens: { src: string; width: number; height: number; alt: string }[];
  /** An orange ring around what the title talks about, in % of the first screen. */
  ring?: { left: number; top: number; width: number; height: number };
  steps: string[];
  quote: Quote;
  /** The quote's picture is a wide logo, which a small circle would cut. */
  wideLogo?: boolean;
  /** The form's Дејност, chosen ahead when the ad speaks to one line of work. */
  practiceType?: number;
  /** The strip of practices under the hero; they are not car services. */
  showClients: boolean;
  sections: SectionId[];
}

// By name and place, so the order of the testimonials can change.
function quoteOf(name: string, role: string): Quote {
  const quote = mk.proof.quotes.find((q) => q.name === name && q.role.includes(role));
  if (!quote) throw new Error(`No testimonial by ${name}, ${role}`);
  return quote;
}

const without = (...ids: SectionId[]) => DEFAULT_SECTIONS.filter((id) => !ids.includes(id));

const { hero, form, features, cta, footer, faq } = mk;

export const VERSIONS: Record<VersionId, Version> = {
  avtoservisi: {
    id: "avtoservisi",
    path: versionPath("avtoservisi"),
    title: "Програма за автосервиси | Appointzy",
    description:
      "Гледате кој ден има место, со слободни часови за механика и за електрика. Возилата, работата и деловите се на едно место.",
    screens: [
      {
        src: avtoDenovi,
        width: 1100,
        height: 976,
        alt: "Два дена во Appointzy: во вторник нема место, во среда има. Под нив се возилата со таблица, работа и делови.",
      },
    ],
    steps: [
      "Зелен ден има место, црвен нема",
      "Кај секое возило: таблица, работа, часови и дали стигнале деловите",
      "Кога колата е готова, му праќате СМС на клиентот",
    ],
    quote: quoteOf("Игор", "Мегатронауто"),
    wideLogo: true,
    practiceType: 5,
    showClients: false,
    sections: ["carService", "faq"],
    dict: {
      ...mk,
      hero: {
        ...hero,
        badgeAudience: "Програма за автосервиси",
        titleBefore: "„Кога да ја донесам?“ ",
        titleHighlight: "Одговорот го гледате веднаш",
        titleAfter: ".",
        subtitle:
          "Гледате кој ден има место уште додека клиентот е на телефон. Возилата, работата и деловите се на едно место.",
        clientsBefore: "Веќе го користи ",
        clientsCount: "Автосервис Мегатронауто",
        clientsAfter: ".",
      },
      form: {
        ...form,
        audience: "За сопственици на автосервиси. Тука не се закажува сервис.",
        patient: "Барам сервис за мојата кола",
        patientNote:
          "Appointzy е програма за автосервиси. За термин јавете се директно во вашиот автосервис.",
      },
      faq: {
        ...faq,
        items: [
          {
            q: "Колку чини?",
            a: "Првите 30 дена се бесплатни. Потоа, од 1500 ден. месечно, со вклучени СМС пораки, па нема посебна сметка за секоја испратена порака. Точната цена за вашиот сервис ви ја кажуваме кога ќе ве контактираме, без обврска.",
          },
          {
            q: "Дали клиентите сами закажуваат?",
            a: "Не. Возилото го внесувате вие, откако ќе се договорите со клиентот. Клиентот добива само СМС.",
          },
          {
            q: "Дали клиентите мора да инсталираат нешто?",
            a: "Не. Добиваат обична СМС порака. Не им треба апликација, ниту интернет.",
          },
          {
            q: "Дали е тешко за учење?",
            a: "Не. Ако знаете да користите Viber, знаете да користите Appointzy. Ви покажуваме како работи, а имате и поддршка на македонски.",
          },
          {
            q: "Што ќе се случи со возилата што веќе се закажани?",
            a: "При поставувањето заедно ги внесуваме. Од првиот ден работите со полн распоред.",
          },
          {
            q: "Работи ли на телефон?",
            a: "Да. Appointzy се отвора во прелистувачот на кој било телефон, таблет или компјутер, без инсталација.",
          },
        ],
      },
      cta: {
        ...cta,
        checklist: cta.checklist.map((item) =>
          item === "Постоечките термини ги внесуваме заедно" ? "Закажаните возила ги внесуваме заедно" : item
        ),
      },
      footer: {
        ...footer,
        about: "Програма за автосервиси: слободни денови, возила, делови и СМС пораки. Направено во Македонија.",
      },
    },
  },

  ordinacii: {
    id: "ordinacii",
    path: versionPath("ordinacii"),
    title: "Термините без прецртување | Appointzy",
    description:
      "Програма за ординации и салони. Кога некој ќе го помести терминот, го поместувате на екранот, без прецртување.",
    screens: [
      {
        src: nedela,
        width: 1100,
        height: 901,
        alt: "Понеделник и вторник во календарот на Appointzy, со име и услуга на секој термин",
      },
    ],
    steps: [
      "Го допирате терминот и му ставате ново време",
      "Сите вработени го гледаат истиот распоред",
      "Пациентот добива СМС потсетник пред терминот",
    ],
    quote: quoteOf("Александра", "Д-р Стојанова"),
    showClients: true,
    // The notebook next to the calendar comes first: it is what the ad shows.
    sections: ["migration", ...without("migration")],
    dict: {
      ...mk,
      hero: {
        ...hero,
        titleBefore: "Термините ",
        titleHighlight: "без прецртување",
        titleAfter: ".",
        subtitle:
          "Кога некој ќе го помести терминот, го поместувате на екранот. Сите вработени го гледаат истиот распоред, на компјутер и на телефон.",
      },
    },
  },

  fizioterapija: {
    id: "fizioterapija",
    path: versionPath("fizioterapija"),
    title: "Програма за физиотерапевти | Appointzy",
    description:
      "Десет терапии внесувате еднаш, а на секој термин пишува која е по ред. Програма за физиотерапевтски ординации.",
    screens: [
      {
        src: terapii,
        width: 1100,
        height: 596,
        alt: "Два дена во календарот на Appointzy. На терминот на Стефан во вторник пишува 7/10.",
      },
    ],
    ring: { left: 87.6, top: 23.2, width: 12, height: 9.6 },
    steps: [
      "Серијата ја внесувате еднаш, со сите датуми",
      "На секој термин пишува која терапија е по ред",
      "Пациентот добива една СМС порака со сите датуми",
    ],
    quote: quoteOf("Мите", "IVΛNUM"),
    practiceType: 2,
    showClients: true,
    sections: without("dental"),
    dict: {
      ...mk,
      hero: {
        ...hero,
        badgeAudience: "Програма за физиотерапевти",
        titleBefore: "Која терапија е денес? ",
        titleHighlight: "Пишува на терминот",
        titleAfter: ".",
        subtitle: "Десет терапии внесувате еднаш. На секој термин пишува која е по ред, на пример 7/10.",
      },
      form: {
        ...form,
        audience: "За сопственици на физиотерапевтски ординации. Тука не се закажува терапија.",
        practiceName: "Име на ординацијата",
      },
      features: {
        ...features,
        // The dental chart is not on this version, so nothing links to it.
        introBefore: "Серии, потсетници и картон на пациентот, на едно место.",
        introLink: "",
        introAfter: "",
      },
    },
  },

  "zaben-karton": {
    id: "zaben-karton",
    path: versionPath("zaben-karton"),
    title: "Програма за стоматолошки ординации | Appointzy",
    description:
      "Допирате на забот и гледате сè што е работено на него, со датум и кој го работел. Програма за стоматолошки ординации.",
    screens: [
      { src: zab26, width: 804, height: 330, alt: "Забен картон во Appointzy со избран заб 26" },
      {
        src: zab26Stavki,
        width: 1100,
        height: 538,
        alt: "Историја на заб 26: коронка и канал од 2026 и пломба МО од 12.12.2024, секоја со датум и име",
      },
    ],
    steps: [
      "Допирате на забот",
      "Гледате што е работено, кога и од кого",
      "Планот за третман го печатите во PDF",
    ],
    quote: quoteOf("Бојан", "АМД Дентал"),
    practiceType: 1,
    showClients: true,
    // The chart to try comes right after the hero: it is what the ad promises.
    sections: ["dental", ...without("dental")],
    dict: {
      ...mk,
      hero: {
        ...hero,
        badgeAudience: "Програма за стоматолошки ординации",
        titleBefore: "Што работевте на ",
        titleHighlight: "заб\u00a026 пред две\u00a0години",
        titleAfter: "?",
        subtitle: "Допирате на забот и гледате сè што е работено на него, со датум и кој го работел.",
      },
      form: {
        ...form,
        audience: "За сопственици на стоматолошки ординации. Тука не се закажува преглед.",
        practiceName: "Име на ординацијата",
      },
    },
  },
};
