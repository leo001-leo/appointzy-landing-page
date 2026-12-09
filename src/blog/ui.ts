import type { Category } from "./types";

/** Where the blog lives. Kept here, apart from the articles, so the landing
 * page's links to it do not pull every article into its bundle. */
export const BLOG_PATH = "/blog/";

// The blog's own words. Macedonian only, like its articles.
export const ui = {
  nav: "Блог",
  home: "Почетна",
  title: "Блог",
  seoTitle: "Блог за ординации: термини, пациенти и СМС потсетници | Appointzy",
  intro:
    "Практични совети за термините, пациентите и потсетниците, и приказни од ординациите што работат со Appointzy.",
  description:
    "Совети за приватни ординации за закажување термини, пропуштени термини и СМС потсетници, и приказни од ординации што работат со Appointzy.",
  categories: {
    advice: "Совети",
    story: "Приказни",
  } as Record<Category, string>,
  summary: "Накратко",
  faq: "Често поставувани прашања",
  more: "Прочитајте и",
  allPosts: "Сите статии",
  read: "Прочитајте",
  minutes: (n: number) => `${n} мин. читање`,
  published: "Објавено",
  updated: "Ажурирано",
  author: "Тимот на Appointzy",
  draft: "Нацрт, не е објавено",
  empty: "Наскоро првите статии.",
  copy: "Копирај",
  copied: "Копирано",
  smsLength: (n: number) =>
    n <= 160
      ? `${n} знаци на латиница: една СМС порака (до 160 знаци)`
      : `${n} знаци: повеќе од една СМС порака`,
  print: "Испечатете ја листата",
  printFooter: "Од блогот на Appointzy",
  months: [
    "јануари",
    "февруари",
    "март",
    "април",
    "мај",
    "јуни",
    "јули",
    "август",
    "септември",
    "октомври",
    "ноември",
    "декември",
  ],
};
