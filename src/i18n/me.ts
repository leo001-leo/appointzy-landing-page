import type { Dict } from "./mk";
import aleksandraPhoto from "../assets/testimonials/aleksandra-ortoalex.jpg";
import amdLogo from "../assets/testimonials/amd-dental-logo.png";
import blazhenkaPhoto from "../assets/testimonials/blazhenka-badent.jpg";
import bojanPhoto from "../assets/testimonials/bojan-fizio-dinamik.jpg";
import danchePhoto from "../assets/testimonials/danche-velvettouch.jpg";
import draganPhoto from "../assets/testimonials/dragan-vesna-dent.jpg";
import ivanumLogo from "../assets/testimonials/ivanum-logo.jpg";
import lidijaArsovskaLogo from "../assets/testimonials/lidija-arsovska-logo.png";
import megatronautoLogo from "../assets/testimonials/megatronauto-logo.jpg";
import naturalijaLogo from "../assets/testimonials/naturalija-logo.jpg";
import terzievskiLogo from "../assets/testimonials/terzievski-logo.png";

// Montenegrin (Latin script, ijekavian), served at "/me/". Same claims as
// the Macedonian page, except the price: Montenegro is billed in euros.
export const me: Dict = {
  meta: {
    title: "Softver za zakazivanje termina za ordinacije | Appointzy",
    description:
      "Appointzy je softver za zakazivanje termina sa automatskim SMS podsjetnicima za stomatološke, fizioterapeutske i druge privatne ordinacije.",
    ogTitle: "Appointzy · Manje propuštenih termina",
    ogDescription:
      "Automatski SMS podsjetnici za pacijente. Sa 9 propuštenih termina mjesečno, na samo 1. Napravljeno u Sjevernoj Makedoniji.",
    ogLocale: "sr_ME",
    country: "Sjeverna Makedonija",
    softwareDescription:
      "Appointzy je softver za zakazivanje termina sa automatskim SMS podsjetnicima za stomatološke, fizioterapeutske i druge privatne ordinacije.",
  },

  language: {
    choose: "Izaberite jezik",
  },

  nav: {
    ctaShort: "Pokažite mi",
  },

  hero: {
    badgeAudience: "Program za ordinacije i salone",
    badgeTrial: "30 dana besplatno",
    titleBefore: "Vaši pacijenti zaboravljaju termine. ",
    titleHighlight: "Appointzy ih podsjeća",
    titleAfter: ".",
    subtitle:
      "Appointzy je softver za zakazivanje termina sa automatskim SMS podsjetnicima. Kod naših korisnika, propušteni termini su pali sa 9 na 1 mjesečno.",
    demoSteps: [
      "Upisujete pacijenta za nekoliko sekundi",
      "Termin je odmah u kalendaru",
      "Pacijent dobija SMS dan prije termina",
    ],
    demoBookingAlt: "Zakazivanje termina u Appointzy-ju na telefonu",
    demoCalendarAlt: "Dnevni kalendar u Appointzy-ju sa zakazanim terminima",
    demoLockDate: "srijeda, 4. novembar",
    demoNow: "sada",
    clientsBefore: "Već ga koristi ",
    clientsCount: "30+ ordinacija",
    clientsAfter: ": stomatoloških, fizioterapeutskih i drugih.",
    clientsLabel: "Ordinacije i studiji koji koriste Appointzy",
    clients: [
      "Badent",
      "Dental Prestige",
      "Vesna Dent",
      "Dr Stojanova",
      "Ortoalex",
      "IVΛNUM",
      "Fizio Dinamik",
      "Terzievski",
      "Naturalija",
      "VelvetTouch",
    ],
  },

  form: {
    title: "Pogledajte program za 15 minuta",
    audience: "Za vlasnike ordinacija, salona i autoservisa. Ovdje se ne zakazuje pregled.",
    contactName: "Vaše ime",
    phone: "Telefon",
    practiceType: "Djelatnost",
    choose: "Izaberite",
    // Values are the API's: 1 dentist, 2 physiotherapist, 3 beauty salon, 4 cardiologist, 99 other.
    // 5, a car service, is only this page's: LeadForm sends it as 99 with its label.
    practiceTypes: [
      { value: 1, label: "Stomatološka ordinacija" },
      { value: 2, label: "Fizioterapeutska ordinacija" },
      { value: 3, label: "Salon ljepote" },
      { value: 4, label: "Kardiološka ordinacija" },
      { value: 5, label: "Autoservis" },
      { value: 99, label: "Druga djelatnost" },
    ],
    // The last choice, for a visitor who is looking for a doctor. Nothing is sent.
    patient: "Ja sam pacijent",
    patientNote:
      "Appointzy je program za ordinacije. Za termin se javite direktno svojoj ordinaciji.",
    practiceTypeOther: "Koja djelatnost?",
    submit: "Pokažite mi program",
    sending: "Šalje se...",
    errors: {
      required: "Popunite sva polja.",
      email: "Unesite ispravan email.",
      phone: "Telefon treba da ima najmanje 6 cifara.",
      tooMany: "Previše pokušaja sa ove mreže. Pokušajte ponovo kasnije.",
      failed: "Nešto nije u redu i prijava nije sačuvana. Pokušajte ponovo.",
    },
    contact: "Pozovemo vas istog radnog dana i za 15 minuta pokažemo kako bi izgledalo kod vas. Bez obaveza.",
    price: "30 dana besplatno, zatim od 40 € mjesečno.",
    noCard: "Bez kartice. Bez instalacije.",
    successTitle: "Hvala vam!",
    successBefore: "Pozvaćemo vas istog radnog dana na ",
    successAfter: ".",
    // The optional second step, once the request is in.
    detailsTitle: "Da se pripremimo za razgovor",
    optional: "(nije obavezno)",
    practiceName: "Naziv ordinacije ili salona",
    practiceNameCarService: "Naziv autoservisa",
    city: "Grad",
    email: "Email",
    detailsSubmit: "Pošalji",
  },

  migration: {
    eyebrow: "Početak",
    titleLine1: "Ne počinjete",
    titleLine2: "od nule",
    text: "Prije početka zajedno unosimo postojeće termine. Od prvog dana kalendar je pun, baš kao sveska, samo bez precrtavanja.",
    notebook: "Sveska",
    names: ["Marija", "Stefan", "Elena", "Darko"],
  },

  problem: {
    eyebrow: "Svakodnevica",
    title: "Zvuči poznato?",
    pains: [
      {
        title: "Telefon zvoni usred intervencije",
        text: "Sa rukavicama na rukama, nema ko da se javi. Pacijent zove triput, pa odustane.",
      },
      {
        title: "Pacijent nije došao",
        text: "Niko ga nije podsjetio. Stolica stoji prazna, a sat je izgubljen.",
      },
      {
        title: "Sveska je puna precrtanih imena",
        text: "Niko ne zna koji termin važi, a koji je otkazan još prošle sedmice.",
      },
    ],
  },

  how: {
    eyebrow: "Kako funkcioniše",
    title: "Kako do prvog termina",
    subtitle: "Tri koraka, ništa više.",
    steps: [
      {
        title: "Ostavite telefon",
        text: "Pozovemo vas, pokažemo kako radi i podesimo sve za vašu ordinaciju. Postojeće termine unosimo zajedno.",
      },
      {
        title: "Unosite termine",
        text: "Novi termin se unosi za desetak sekundi, sa računara ili sa telefona.",
      },
      {
        title: "Pacijenti dobijaju podsjetnik",
        text: "SMS poruka se šalje sama, dan prije termina. Vi ne radite ništa.",
      },
    ],
  },

  features: {
    eyebrow: "Mogućnosti",
    title: "Sve što jednoj ordinaciji treba",
    introBefore:
      "Ovo dobija svaka ordinacija: stomatološka, fizioterapeutska ili neka druga. Stomatolozi dobijaju i ",
    introLink: "stomatološki karton",
    introAfter: ".",
    sms: {
      title: "Automatski SMS podsjetnici",
      text: "Poruka se šalje sama, dan prije termina. Pacijent ne zaboravlja, a vi ne zovete.",
      reminder: "Podsjećamo: sjutra u 10:00 imate termin kod dr Stojanovske.",
      sent: "Poslato automatski",
    },
    stat: {
      title: "Manje praznih stolica",
      text: "Sa 9 propuštenih termina mjesečno, na samo 1.",
      without: "bez podsjetnika",
      with: "sa Appointzy-jem",
    },
    templates: {
      title: "SMS šabloni koje pišete vi",
      text: "Poruku sastavljate svojim riječima i dodajete {ime}, {datum} i {vrijeme}. Podesite je jednom, a sistem je šalje svakom pacijentu.",
      yourTemplate: "Vaš šablon",
      template: [
        { text: "Poštovana " },
        { variable: "{ime}" },
        { text: ", podsjećamo vas na termin " },
        { variable: "{datum}" },
        { text: " u " },
        { variable: "{vrijeme}" },
        { text: "." },
      ],
      patientGets: "Šta pacijent dobija",
      result: "Poštovana Marija, podsjećamo vas na termin 12.10. u 10:00.",
    },
    phone: {
      title: "Radi na telefonu",
      text: "Otvara se u pretraživaču. Bez instalacije, odakle god.",
      rows: ["09:00 · Marija P.", "10:30 · Stefan N.", "12:00 · Elena J."],
    },
    calendar: {
      title: "Jasan dan i jasna sedmica",
      text: "Cijela sedmica na jedan pogled, po zaposlenom. Bez precrtavanja, bez gužve u svesci.",
      alt: "Sedmični prikaz kalendara u Appointzy-ju",
    },
    recurring: {
      title: "Ponavljajuće posjete",
      text: "Serija od deset fizioterapija? Unesete je jednom, a sistem zakaže sve termine. Pacijent dobija SMS sa svim datumima i podsjetnik prije prvog.",
      dates: ["Pon 12.10.", "Sri 14.10.", "Pet 16.10.", "Pon 19.10.", "Sri 21.10."],
    },
    records: {
      title: "Karton i snimci pacijenta",
      text: "Snimci i istorija posjeta stoje uz pacijenta, u sistemu. Ne tražite po folderima, USB-ovima ili starom računaru.",
      initials: "MP",
      patient: "Marija Petrovska",
      lastVisit: "Posljednja posjeta: 12.10.",
      images: ["Snimak 14.03.", "Snimak 12.10."],
      visits: ["Uklanjanje kamenca", "Kontrola", "Plomba"],
    },
    branding: {
      title: "Sa vašim logom i vašim bojama",
      text: "Aplikacija izgleda kao vaša. Radno vrijeme, usluge i zaposleni podešeni su kao kod vas.",
      logo: "VAŠ LOGO",
    },
    // Car services: only on the ordinary page, not on the versions for ads.
    car: {
      introBefore: " Autoservisi imaju ",
      introLink: "svoj\u00a0kalendar",
      introAfter: ".",
      eyebrow: "Za autoservise",
      title: "„Kad da ga dovezem?“",
      text: "Zelen dan ima mjesta, crven nema. Posebno za mehaniku i za elektriku, pa odgovarate dok je klijent još na telefonu.",
      points: [
        { title: "„Je li gotov?“", text: "Kad završite, šaljete mu SMS. Poruka je već napisana." },
        { title: "Djelovi", text: "Crvena oznaka: čekaju se. Zelena:\u00a0stigli\u00a0su." },
        { title: "Istorija po tablici", text: "Šta je rađeno na autu i kad." },
      ],
      // Their own page is in Macedonian only, so the other languages leave it empty.
      page: "",
      alt: "Dva dana u Appointzy-ju: u utorak nema mjesta, u srijedu ima. Ispod su vozila sa tablicom, poslom i djelovima.",
    },
    invoices: {
      title: "Ulazne fakture i PDV",
      text: "Fakture dobavljača unosite uz automatski obračun PDV-a i ukupnih iznosa. Fotografišite fakturu telefonom i AI popunjava podatke.",
      net: "Neto",
      vat: "PDV 18%",
      total: "Ukupno",
      amounts: ["13.500", "2.430", "15.930"],
    },
  },

  assistant: {
    eyebrow: "AI asistent",
    titleBefore: "Vi pišete. ",
    titleHighlight: "AI asistent zakazuje.",
    text: "Napišite šta vam treba, kao kolegi. Asistent pronalazi slobodan termin i upisuje ga u kalendar.",
    actions: ["Zakazuje", "Mijenja", "Pomjera", "Otkazuje"],
    chatTitle: "AI Asistent",
    // You, the assistant, you, the assistant.
    chat: [
      "Pomjeri Anu Popović sa sjutra na petak popodne.",
      "U petak popodne slobodni su 14:00 i 16:30. Koji od njih da zakažem?",
      "14:00",
      "Gotovo, termin je pomjeren.",
    ],
    done: "Ana Popović · petak, 14:00",
    placeholder: "Napišite poruku…",
  },

  calculator: {
    eyebrow: "Računica",
    title: "Koliko vas koštaju propušteni termini?",
    text: "Podesite brojeve prema vašoj ordinaciji.",
    missedLabel: "Propuštenih termina mjesečno",
    priceLabel: "Prosječna cijena jednog termina",
    monthLabel: "Gubite mjesečno",
    yearLabel: "Gubite godišnje",
    // Sums in this page's currency. monthlyPrice is the "from" price the
    // rest of the page names; missedStart is the page's own "9" figure.
    currency: "€",
    thousands: ".",
    monthlyPrice: 40,
    priceMin: 5,
    priceMax: 80,
    priceStep: 1,
    priceStart: 15,
    missedStart: 9,
    // One sentence per number form, as the verb changes with it too. {n} is
    // how many more patients pay for Appointzy; the middle part is bold.
    paysOff: {
      one: { before: "Dovoljno je da mjesečno dođe još ", bold: "{n} pacijent", after: " i Appointzy se isplatio." },
      few: { before: "Dovoljno je da mjesečno dođu još ", bold: "{n} pacijenta", after: " i Appointzy se isplatio." },
      many: { before: "Dovoljno je da mjesečno dođe još ", bold: "{n} pacijenata", after: " i Appointzy se isplatio." },
    },
    otherwise:
      "Automatski SMS podsjetnici smanjuju propuštene termine. Dobijate i kalendar, kartone pacijenata i AI asistenta.",
  },

  dental: {
    eyebrow: "Za stomatološke ordinacije",
    titleBefore: "Stomatološki karton sa istorijom za ",
    titleHighlight: "svaki zub",
    subtitle:
      "Dodirnite zub i vidite sve: dijagnozu, tretmane, bilješke i ko je šta uradio i kada. Bez traženja po papirnim kartonima.",
    initials: "MP",
    patient: "Marija Petrovska",
    patientMeta: "Stomatološki karton · 34 god.",
    alertLabel: "Medicinsko upozorenje:",
    alert: "Alergija na penicilin",
    summary: { findings: "Nalazi", planned: "Planirano", done: "Završeno" },
    hint: "Dodirnite zub da vidite njegovu istoriju.",
    sideRight: "Desna strana",
    sideLeft: "Lijeva strana",
    tooth: "Zub",
    hasRecords: "ima zapise",
    types: [
      "",
      "Centralni sjekutić",
      "Lateralni sjekutić",
      "Očnjak",
      "Prvi premolar",
      "Drugi premolar",
      "Prvi molar",
      "Drugi molar",
      "Treći molar",
    ],
    sides: ["", "gore desno", "gore lijevo", "dolje lijevo", "dolje desno"],
    status: {
      finding: "Aktivno",
      planned: "Planirano",
      done: "Završeno",
      existing: "Postojeće",
      resolved: "Riješeno",
    },
    items: "Stavke",
    notes: "Bilješke",
    history: "Istorija zuba",
    empty: "Nema zapisa. U aplikaciji ovdje unosite nalaz, tretman ili bilješku.",
    legendLabel: "Legenda",
    legend: {
      finding: "Nalaz",
      planned: "Planirano",
      done: "Urađeno ovdje",
      existing: "Postojeće",
      missing: "Nedostaje",
      note: "Ima bilješku",
    },
    records: {
      16: {
        items: [{ name: "Krunica", status: "existing", date: "02.09." }],
        history: [{ date: "02.09.", text: "Uneseno: Krunica, postojeće", by: "dr Trajkovski" }],
      },
      11: {
        items: [{ name: "Plomba M", status: "done", date: "09.09." }],
        history: [{ date: "09.09.", text: "Završeno: Plomba M", by: "dr Nikolovska" }],
      },
      26: {
        items: [
          { name: "Karijes", status: "finding", date: "23.09." },
          { name: "Plomba MO", status: "planned", date: "23.09." },
        ],
        history: [
          { date: "23.09.", text: "Planirano: Plomba MO", by: "dr Trajkovski" },
          { date: "23.09.", text: "Uneseno: Karijes", by: "dr Trajkovski" },
        ],
      },
      36: {
        items: [
          { name: "Kanal, 3 kanala", status: "done", date: "14.09." },
          { name: "Plomba OD", status: "done", date: "21.09." },
          { name: "Karijes", status: "resolved", date: "21.09." },
        ],
        note: "Osjetljiv na hladno nakon tretmana. Kontrola za šest mjeseci.",
        history: [
          { date: "21.09.", text: "Završeno: Plomba OD", by: "dr Nikolovska" },
          { date: "14.09.", text: "Završeno: Kanal", by: "dr Nikolovska" },
          { date: "02.09.", text: "Uneseno: Karijes", by: "dr Trajkovski" },
        ],
      },
      46: {
        items: [{ name: "Nedostaje", status: "existing", date: "02.09." }],
        history: [{ date: "02.09.", text: "Uneseno: Nedostaje", by: "dr Trajkovski" }],
      },
      47: {
        items: [{ name: "Karijes", status: "finding", date: "23.09." }],
        history: [{ date: "23.09.", text: "Uneseno: Karijes", by: "dr Trajkovski" }],
      },
    },
    points: [
      {
        title: "Nalazi i tretmani na zubu",
        text: "Karijes, plomba, kanal, krunica, most ili implant, označeni na zubu i na površini gdje se nalaze.",
      },
      {
        title: "Ko, šta i kada",
        text: "Svaka promjena se bilježi sa datumom i imenom. Možete vidjeti i kako je karton izgledao bilo kog dana.",
      },
      {
        title: "Plan terapije u PDF-u",
        text: "Planirani tretmani sa cijenama, u numerisanom PDF-u za pacijenta. Šta je prihvatio, a šta odbio, ostaje zabilježeno.",
      },
      {
        title: "Cijene Stomatološke komore",
        text: "Standardne usluge sa minimalnim cijenama Stomatološke komore Makedonije prilagodite i dodajte odjednom.",
      },
    ],
  },

  proof: {
    eyebrow: "Povjerenje",
    title: "Proizvod iz regiona, nastao zajedno sa ordinacijama i studijima",
    intro:
      "Appointzy je razvijen u Sjevernoj Makedoniji, uz prijedloge ordinacija i studija koji ga koriste svaki dan.",
    statCount: "30+",
    statLabel: "ordinacija i studija ga već koristi",
    appointmentsCount: "60.000+",
    appointmentsLabel: "zakazanih termina do sada",
    quoteOpen: "„",
    quoteClose: "“",
    prev: "Prethodna mišljenja",
    next: "Sljedeća mišljenja",
    quotes: [
      {
        text: "Preporučujem ga svakome ko radi sa terminima. Za jedan dan smo imali sistem podešen i u upotrebi. Jednostavno i praktično.",
        name: "Dragan",
        role: "Stomatološka ordinacija Vesna Dent",
        photo: draganPhoto,
      },
      {
        text: "Kontrole koje se ponavljaju mjesecima sada se zakazuju unaprijed, a podsjetnici stižu sami. Ogromno olakšanje za nas.",
        name: "Aleksandra",
        role: "Stomatološka ordinacija Ortoalex",
        photo: aleksandraPhoto,
      },
      {
        text: "Raspored gledam na telefonu, gdje god da sam. Podsjetnici idu sami, pa pacijenti rijetko zaborave termin, a ja ne gubim vrijeme na pozive.",
        name: "Bojan",
        role: "Fizioterapeutska ordinacija Fizio Dinamik",
        photo: bojanPhoto,
      },
      {
        text: "Naši pacijenti dolaze na serije od više terapija. Seriju unesem jednom, a pacijent dobije poruku sa svim datumima. Ranije sam svaki termin potvrđivao pozivom.",
        name: "Mite",
        role: "Fizioterapeutska ordinacija IVΛNUM",
        logo: ivanumLogo,
      },
      {
        text: "Kad pacijent sjedne u stolicu, karton mi je već otvoren. Za svaki zub vidim šta je rađeno, kada i ko je to radio, bez listanja papira.",
        name: "Bojan",
        role: "Stomatološka ordinacija AMD Dental",
        logo: amdLogo,
      },
      {
        text: "Sa Appointzy-jem više nemamo problema sa duplim terminima i propuštenim zakazivanjima. Sve je jasno i pregledno, a osoblje je brzo savladalo sistem.",
        name: "Blaženka",
        role: "Stomatološka ordinacija Badent",
        photo: blazhenkaPhoto,
        focus: "50% 60%",
      },
      {
        text: "Kad pacijent pita koliko mu je terapija ostalo, odgovor vidim na samom terminu. Piše koja je po redu, pa ne moram da brojim unazad.",
        name: "Sandra",
        role: "Ordinacija za fizikalnu terapiju Dr Lidija Arsovska",
        logo: lidijaArsovskaLogo,
      },
      {
        text: "Konačno imamo pregled cijele sedmice bez telefonskih poziva i sveske. Pacijenti dolaze na vrijeme zahvaljujući podsjetnicima.",
        name: "Aleksandra",
        role: "Fizioterapeutska ordinacija Dr Stojanova",
      },
      {
        text: "Otkako pacijenti dobijaju SMS podsjetnik, prazni termini su rijetkost. Više ne gubimo vrijeme na pozive i potvrđivanje.",
        name: "Boban",
        role: "Stomatološka ordinacija Terzievski",
        logo: terzievskiLogo,
      },
      {
        text: "Poruke smo napisali svojim riječima, pa pacijenti dobijaju podsjetnik koji zvuči kao da je od nas.",
        name: "Viktor",
        role: "Stomatološka ordinacija Naturalija",
        photo: naturalijaLogo,
      },
      {
        text: "Kad klijent ne dođe, dizalica stoji prazna, a majstor čeka. Otkako klijenti dobijaju SMS podsjetnik dan prije servisa, to se rijetko dešava.",
        name: "Igor",
        role: "Auto servis Megatronauto",
        photo: megatronautoLogo,
        focus: "50% 50%",
      },
      {
        text: "Klijenti dobijaju SMS podsjetnik prije svakog tretmana, pa rijetko ko zaboravi termin. Cijeli dan vidim na jedan pogled i zakazujem za nekoliko sekundi.",
        name: "Danče",
        role: "Studio ljepote VelvetTouch",
        photo: danchePhoto,
      },
    ],
  },

  faq: {
    eyebrow: "Pitanja",
    title: "Najčešća pitanja",
    items: [
      {
        q: "Koliko košta?",
        a: "Prvih 30 dana je besplatno. Nakon toga, od 40 € mjesečno, sa uključenim SMS porukama, pa nema posebnog računa za svaku poslatu poruku. Tačnu cijenu za vašu ordinaciju kažemo vam kada vas kontaktiramo, bez obaveze.",
      },
      {
        q: "Da li je Appointzy softver za stomatološku ordinaciju?",
        a: "Da, ali ne samo za njih. Appointzy je softver za zakazivanje termina za stomatološke i fizioterapeutske ordinacije, studije ljepote i druge privatne prakse. Stomatološke ordinacije dobijaju i stomatološki karton: nalaze, tretmane, bilješke i istoriju za svaki zub.",
      },
      {
        q: "Šta ako već koristimo drugi program?",
        a: "Nije problem. Prilikom podešavanja zajedno unosimo postojeće termine, tako da od prvog dana radite sa punim kalendarom.",
      },
      {
        q: "Da li je teško za učenje?",
        a: "Nije. Ako znate da koristite Viber, znate da koristite i Appointzy. Unos termina traje desetak sekundi, a sve ostalo ide samo.",
      },
      {
        q: "Da li pacijenti moraju nešto da instaliraju?",
        a: "Ne. Pacijenti dobijaju običnu SMS poruku. Ne treba im aplikacija, ni internet.",
      },
      {
        q: "Šta će biti sa terminima iz sveske?",
        a: "Prilikom podešavanja zajedno unosimo postojeće termine. Od prvog dana radite sa punim kalendarom.",
      },
      {
        q: "Radi li na telefonu?",
        a: "Da. Appointzy se otvara u pretraživaču na bilo kom telefonu, tabletu ili računaru, bez instalacije.",
      },
      {
        q: "Da li Appointzy ima AI asistenta?",
        a: "Da. Napišete šta vam treba, kao kolegi, a AI asistent zakazuje, mijenja, pomjera i otkazuje termine. Nudi samo slobodne termine.",
      },
      {
        q: "Ko šalje podsjetnike?",
        a: "Sistem, automatski, dan prije termina. Vi samo unesete termin i ništa više.",
      },
    ],
  },

  cta: {
    eyebrow: "Počnite",
    titleBefore: "Počnite još ",
    titleHighlight: "danas",
    text: "Ostavite telefon, pozovemo vas istog radnog dana i za 15 minuta pokažemo kako radi. Bez obaveza, bez kartice.",
    checklist: [
      "30 dana besplatno, zatim od 40 € mjesečno",
      "SMS poruke su uključene u cijenu",
      "Postojeće termine unosimo zajedno",
      "Podrška tima iz regiona",
    ],
  },

  footer: {
    about:
      "Softver za zakazivanje termina i SMS podsjetnike za stomatološke, fizioterapeutske i druge privatne ordinacije. Napravljeno u Sjevernoj Makedoniji.",
    rights: "© 2026 Appointzy. Sva prava zadržana.",
  },
};
