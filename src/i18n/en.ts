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

// English, served at "/en/". Same claims as the Macedonian page, nothing
// added. Names of people and practices are transliterated.
export const en: Dict = {
  meta: {
    title: "Appointment Scheduling Software for Clinics | Appointzy",
    description:
      "Appointzy is appointment scheduling software with automatic SMS reminders for dental, physiotherapy and other private practices in North Macedonia.",
    ogTitle: "Appointzy · Fewer missed appointments",
    ogDescription:
      "Automatic SMS reminders for your patients. From 9 missed appointments a month to just 1. Made in North Macedonia.",
    ogLocale: "en_GB",
    country: "North Macedonia",
    softwareDescription:
      "Appointzy is appointment scheduling software with automatic SMS reminders for dental, physiotherapy and other private practices in North Macedonia.",
  },

  language: {
    choose: "Choose language",
  },

  nav: {
    ctaShort: "Show me",
  },

  hero: {
    badgeAudience: "Software for practices and salons",
    badgeTrial: "30 days free",
    titleBefore: "Your patients forget appointments. ",
    titleHighlight: "Appointzy reminds them",
    titleAfter: ".",
    subtitle:
      "Appointzy is appointment scheduling software with automatic SMS reminders. For our customers, missed appointments dropped from 9 to 1 a month.",
    demoSteps: [
      "You add the patient in seconds",
      "It is in the calendar right away",
      "The patient gets an SMS the day before",
    ],
    demoBookingAlt: "Booking an appointment in Appointzy on a phone",
    demoCalendarAlt: "Day calendar in Appointzy with the booked appointments",
    demoLockDate: "Wednesday, 4 November",
    demoNow: "now",
    clientsBefore: "Already used by ",
    clientsCount: "30+ practices",
    clientsAfter: ": dental, physiotherapy and more.",
    clientsLabel: "Practices and studios that use Appointzy",
    clients: [
      "Badent",
      "Dental Prestige",
      "Vesna Dent",
      "Dr. Stojanova",
      "Ortoalex",
      "IVΛNUM",
      "Fizio Dinamik",
      "Terzievski",
      "Naturalija",
      "VelvetTouch",
    ],
  },

  form: {
    title: "See the software in 15 minutes",
    audience: "For owners of practices, salons and car services. You can't book a doctor's visit here.",
    contactName: "Your name",
    phone: "Phone",
    practiceType: "Field",
    choose: "Choose",
    // Values are the API's: 1 dentist, 2 physiotherapist, 3 beauty salon, 4 cardiologist, 99 other.
    // 5, a car service, is only this page's: LeadForm sends it as 99 with its label.
    practiceTypes: [
      { value: 1, label: "Dental practice" },
      { value: 2, label: "Physiotherapy practice" },
      { value: 3, label: "Beauty salon" },
      { value: 4, label: "Cardiology practice" },
      { value: 5, label: "Car service" },
      { value: 99, label: "Other business" },
    ],
    // The last choice, for a visitor who is looking for a doctor. Nothing is sent.
    patient: "I'm a patient",
    patientNote:
      "Appointzy is software for practices. To book an appointment, contact your practice directly.",
    practiceTypeOther: "Which field?",
    submit: "Show me the software",
    sending: "Sending...",
    errors: {
      required: "Fill in every field.",
      email: "Enter a valid email.",
      phone: "The phone needs at least 6 digits.",
      tooMany: "Too many tries from this network. Try again later.",
      failed: "Something went wrong and your request wasn't saved. Please try again.",
    },
    contact: "We call you the same working day and in 15 minutes show you how it would look for your practice. No commitment.",
    price: "30 days free, then from 1500 MKD a month.",
    noCard: "No card. No installation.",
    successTitle: "Thank you!",
    successBefore: "We will call you the same working day at ",
    successAfter: ".",
    // The optional second step, once the request is in.
    detailsTitle: "To help us prepare for the call",
    optional: "(optional)",
    practiceName: "Name of the practice or salon",
    practiceNameCarService: "Name of the car service",
    city: "City",
    email: "Email",
    detailsSubmit: "Send",
  },

  migration: {
    eyebrow: "Getting started",
    titleLine1: "You don't start",
    titleLine2: "from scratch",
    text: "Before you start, we enter your existing appointments together. From day one your calendar is full, just like your notebook, only without the crossed-out lines.",
    notebook: "Notebook",
    names: ["Marija", "Stefan", "Elena", "Darko"],
  },

  problem: {
    eyebrow: "Every day",
    title: "Sound familiar?",
    pains: [
      {
        title: "The phone rings mid-treatment",
        text: "With gloves on, nobody can pick up. The patient calls three times, then gives up.",
      },
      {
        title: "The patient didn't show up",
        text: "Nobody reminded them. The chair sits empty and the hour is lost.",
      },
      {
        title: "The notebook is full of crossed-out names",
        text: "Nobody knows which appointments still stand and which were cancelled last week.",
      },
    ],
  },

  how: {
    eyebrow: "How it works",
    title: "Getting to your first appointment",
    subtitle: "Three steps, nothing more.",
    steps: [
      {
        title: "Leave your phone",
        text: "We call you, show you how it works and set everything up for your practice. We enter your existing appointments together.",
      },
      {
        title: "Add appointments",
        text: "A new appointment takes about ten seconds, from a computer or a phone.",
      },
      {
        title: "Patients get a reminder",
        text: "The SMS goes out on its own, the day before the appointment. You don't have to do a thing.",
      },
    ],
  },

  features: {
    eyebrow: "Features",
    title: "Everything a practice needs",
    introBefore:
      "Every practice gets all of this: dental, physiotherapy or any other. Dentists also get a ",
    introLink: "dental chart",
    introAfter: ".",
    sms: {
      title: "Automatic SMS reminders",
      text: "The message goes out on its own, the day before the appointment. The patient doesn't forget, and you don't have to call.",
      reminder: "Reminder: you have an appointment with Dr. Stojanovska tomorrow at 10:00.",
      sent: "Sent automatically",
    },
    stat: {
      title: "Fewer empty chairs",
      text: "From 9 missed appointments a month to just 1.",
      without: "without reminders",
      with: "with Appointzy",
    },
    templates: {
      title: "SMS templates you write yourself",
      text: "Write the message in your own words and add {name}, {date} and {time}. Set it up once and the system sends it to every patient.",
      yourTemplate: "Your template",
      template: [
        { text: "Dear " },
        { variable: "{name}" },
        { text: ", this is a reminder of your appointment on " },
        { variable: "{date}" },
        { text: " at " },
        { variable: "{time}" },
        { text: "." },
      ],
      patientGets: "What the patient receives",
      result: "Dear Marija, this is a reminder of your appointment on 12 Oct at 10:00.",
    },
    phone: {
      title: "Works on your phone",
      text: "Opens in the browser. No installation, from anywhere.",
      rows: ["09:00 · Marija P.", "10:30 · Stefan N.", "12:00 · Elena J."],
    },
    calendar: {
      title: "A clear day and a clear week",
      text: "The whole week at a glance, per staff member. No crossing out, no cluttered notebook.",
      alt: "Weekly view of the calendar in Appointzy",
    },
    recurring: {
      title: "Recurring visits",
      text: "A course of ten physiotherapy sessions? Enter it once and the system books them all. The patient gets an SMS with every date and a reminder before the first one.",
      dates: ["Mon 12 Oct", "Wed 14 Oct", "Fri 16 Oct", "Mon 19 Oct", "Wed 21 Oct"],
    },
    records: {
      title: "Patient records and images",
      text: "Images and visit history stay with the patient, in the system. No more searching through folders, USB sticks or an old computer.",
      initials: "MP",
      patient: "Marija Petrovska",
      lastVisit: "Last visit: 12 Oct",
      images: ["Image 14 Mar", "Image 12 Oct"],
      visits: ["Scaling", "Check-up", "Filling"],
    },
    branding: {
      title: "Your logo, your colours",
      text: "The app looks like yours. Working hours, services and staff are set up the way you work.",
      logo: "YOUR LOGO",
    },
    // Car services: only on the ordinary page, not on the versions for ads.
    car: {
      introBefore: " Car services get ",
      introLink: "their\u00a0own\u00a0calendar",
      introAfter: ".",
      eyebrow: "For car services",
      title: "“When can I bring it in?”",
      text: "A green day has room, a red one doesn't. Mechanical and electrical work are shown separately, so you answer while the customer is still on the phone.",
      points: [
        { title: "“Is it ready?”", text: "When you finish, you send the customer an SMS. The message is already written." },
        { title: "Parts", text: "Red sign: still waiting. Green:\u00a0they\u00a0are\u00a0in." },
        { title: "History by plate", text: "What was done on the car, and when." },
      ],
      // Their own page is in Macedonian only, so the other languages leave it empty.
      page: "",
      alt: "Two days in Appointzy: Tuesday is full, Wednesday has room. Under each day are the cars with plate, work and parts.",
    },
    invoices: {
      title: "Supplier invoices and VAT",
      text: "Enter supplier invoices with VAT and totals calculated automatically. Take a photo of the invoice with your phone and AI fills in the details.",
      net: "Net",
      vat: "VAT 18%",
      total: "Total",
      amounts: ["13,500", "2,430", "15,930"],
    },
  },

  assistant: {
    eyebrow: "AI assistant",
    titleBefore: "You type. ",
    titleHighlight: "The AI assistant books.",
    text: "Write what you need, the way you would to a colleague. The assistant finds the free time and puts it in the calendar.",
    actions: ["Books", "Edits", "Moves", "Cancels"],
    chatTitle: "AI Assistant",
    // You, the assistant, you, the assistant.
    chat: [
      "Move Ana Nikolova from tomorrow to Friday afternoon.",
      "On Friday afternoon 14:00 and 16:30 are free. Which of the two should I book?",
      "14:00",
      "Done, the appointment has been moved.",
    ],
    done: "Ana Nikolova · Friday, 14:00",
    placeholder: "Type a message…",
  },

  calculator: {
    eyebrow: "Calculator",
    title: "What do missed appointments cost you?",
    text: "Set the numbers to match your practice.",
    missedLabel: "Missed appointments a month",
    priceLabel: "Average price of one appointment",
    monthLabel: "You lose a month",
    yearLabel: "You lose a year",
    // Sums in this page's currency. monthlyPrice is the "from" price the
    // rest of the page names; missedStart is the page's own "9" figure.
    currency: "MKD",
    thousands: ",",
    monthlyPrice: 1500,
    priceMin: 300,
    priceMax: 5000,
    priceStep: 100,
    priceStart: 1000,
    missedStart: 9,
    // One sentence per number form, as the verb changes with it too. {n} is
    // how many more patients pay for Appointzy; the middle part is bold.
    paysOff: {
      one: { before: "Just ", bold: "{n} more patient", after: " a month showing up, and Appointzy has paid for itself." },
      few: { before: "Just ", bold: "{n} more patients", after: " a month showing up, and Appointzy has paid for itself." },
      many: { before: "Just ", bold: "{n} more patients", after: " a month showing up, and Appointzy has paid for itself." },
    },
    otherwise:
      "Automatic SMS reminders cut missed appointments. You also get a calendar, patient records and an AI assistant.",
  },

  dental: {
    eyebrow: "For dental practices",
    titleBefore: "A dental chart with a history for ",
    titleHighlight: "every tooth",
    subtitle:
      "Tap a tooth and see everything: diagnosis, treatments, notes, and who did what and when. No more searching through paper records.",
    initials: "MP",
    patient: "Marija Petrovska",
    patientMeta: "Dental chart · age 34",
    alertLabel: "Medical alert:",
    alert: "Penicillin allergy",
    summary: { findings: "Findings", planned: "Planned", done: "Done" },
    hint: "Tap or click a tooth to see its history.",
    sideRight: "Right side",
    sideLeft: "Left side",
    tooth: "Tooth",
    hasRecords: "has records",
    types: [
      "",
      "Central incisor",
      "Lateral incisor",
      "Canine",
      "First premolar",
      "Second premolar",
      "First molar",
      "Second molar",
      "Third molar",
    ],
    sides: ["", "upper right", "upper left", "lower left", "lower right"],
    status: {
      finding: "Active",
      planned: "Planned",
      done: "Done",
      existing: "Existing",
      resolved: "Resolved",
    },
    items: "Items",
    notes: "Notes",
    history: "Tooth history",
    empty: "Nothing recorded. In the app, this is where you add a finding, a treatment or a note.",
    legendLabel: "Legend",
    legend: {
      finding: "Finding",
      planned: "Planned",
      done: "Done here",
      existing: "Existing",
      missing: "Missing",
      note: "Has a note",
    },
    records: {
      16: {
        items: [{ name: "Crown", status: "existing", date: "2 Sep" }],
        history: [{ date: "2 Sep", text: "Recorded: Crown, existing", by: "Dr. Trajkovski" }],
      },
      11: {
        items: [{ name: "Filling M", status: "done", date: "9 Sep" }],
        history: [{ date: "9 Sep", text: "Completed: Filling M", by: "Dr. Nikolovska" }],
      },
      26: {
        items: [
          { name: "Caries", status: "finding", date: "23 Sep" },
          { name: "Filling MO", status: "planned", date: "23 Sep" },
        ],
        history: [
          { date: "23 Sep", text: "Planned: Filling MO", by: "Dr. Trajkovski" },
          { date: "23 Sep", text: "Recorded: Caries", by: "Dr. Trajkovski" },
        ],
      },
      36: {
        items: [
          { name: "Root canal, 3 canals", status: "done", date: "14 Sep" },
          { name: "Filling OD", status: "done", date: "21 Sep" },
          { name: "Caries", status: "resolved", date: "21 Sep" },
        ],
        note: "Sensitive to cold after the treatment. Check-up in six months.",
        history: [
          { date: "21 Sep", text: "Completed: Filling OD", by: "Dr. Nikolovska" },
          { date: "14 Sep", text: "Completed: Root canal", by: "Dr. Nikolovska" },
          { date: "2 Sep", text: "Recorded: Caries", by: "Dr. Trajkovski" },
        ],
      },
      46: {
        items: [{ name: "Missing", status: "existing", date: "2 Sep" }],
        history: [{ date: "2 Sep", text: "Recorded: Missing", by: "Dr. Trajkovski" }],
      },
      47: {
        items: [{ name: "Caries", status: "finding", date: "23 Sep" }],
        history: [{ date: "23 Sep", text: "Recorded: Caries", by: "Dr. Trajkovski" }],
      },
    },
    points: [
      {
        title: "Findings and treatments on the tooth",
        text: "Caries, fillings, root canals, crowns, bridges and implants, marked on the tooth and on the exact surface.",
      },
      {
        title: "Who, what and when",
        text: "Every change is logged with a date and a name. You can even see how the chart looked on any past day.",
      },
      {
        title: "Treatment plan as a PDF",
        text: "Planned treatments with prices, in a numbered PDF for the patient. What they accepted and what they declined stays on record.",
      },
      {
        title: "Dental Chamber prices",
        text: "Adjust the standard services with the minimum prices of the Dental Chamber of Macedonia and add them all at once.",
      },
    ],
  },

  proof: {
    eyebrow: "Trust",
    title: "A local product, built with local practices and studios",
    intro:
      "Appointzy is developed in North Macedonia, with input from the practices and studios that use it every day.",
    statCount: "30+",
    statLabel: "practices and studios already use it",
    appointmentsCount: "60,000+",
    appointmentsLabel: "appointments booked so far",
    quoteOpen: "“",
    quoteClose: "”",
    prev: "Previous testimonials",
    next: "Next testimonials",
    quotes: [
      {
        text: "I recommend it to anyone who works with appointments. We had the system set up and running within a day. Simple and practical.",
        name: "Dragan",
        role: "Vesna Dent dental practice",
        photo: draganPhoto,
      },
      {
        text: "Check-ups that repeat for months are now booked in advance, and the reminders arrive on their own. A huge relief for us.",
        name: "Aleksandra",
        role: "Ortoalex dental practice",
        photo: aleksandraPhoto,
      },
      {
        text: "I check my schedule on my phone, wherever I am. The reminders go out on their own, so patients rarely forget an appointment and I don't waste time on calls.",
        name: "Bojan",
        role: "Fizio Dinamik physiotherapy practice",
        photo: bojanPhoto,
      },
      {
        text: "Our patients come for a series of sessions. I enter the series once and the patient gets a message with all the dates. I used to confirm every appointment with a phone call.",
        name: "Mite",
        role: "IVΛNUM physiotherapy practice",
        logo: ivanumLogo,
      },
      {
        text: "When the patient sits down, their dental chart is already open in front of me. For every tooth I see what was done, when and by whom, with no paper to leaf through.",
        name: "Bojan",
        role: "AMD Dental practice",
        logo: amdLogo,
      },
      {
        text: "With Appointzy we no longer have double bookings or missed appointments. Everything is clear and easy to follow, and our staff picked up the system quickly.",
        name: "Blazhenka",
        role: "Badent dental practice",
        photo: blazhenkaPhoto,
        focus: "50% 60%",
      },
      {
        text: "When a patient asks how many sessions they have left, I see the answer on the appointment itself. It says which session it is, so I don't have to count back.",
        name: "Sandra",
        role: "Dr. Lidija Arsovska physical therapy practice",
        logo: lidijaArsovskaLogo,
      },
      {
        text: "Finally we can see the whole week without phone calls or a notebook. Patients arrive on time thanks to the reminders.",
        name: "Aleksandra",
        role: "Dr. Stojanova physiotherapy practice",
      },
      {
        text: "Since our patients started getting SMS reminders, empty slots are rare. We no longer waste time calling to confirm.",
        name: "Boban",
        role: "Terzievski dental practice",
        logo: terzievskiLogo,
      },
      {
        text: "We wrote the messages in our own words, so patients get a reminder that sounds like it comes from us.",
        name: "Viktor",
        role: "Naturalija dental practice",
        photo: naturalijaLogo,
      },
      {
        text: "When a customer doesn't show up, the lift stands empty and the mechanic waits. Since our customers started getting an SMS reminder the day before their service, that rarely happens.",
        name: "Igor",
        role: "Megatronauto car service",
        photo: megatronautoLogo,
        focus: "50% 50%",
      },
      {
        text: "Clients get an SMS reminder before every treatment, so hardly anyone forgets their appointment. I see the whole day at a glance and book in seconds.",
        name: "Danche",
        role: "VelvetTouch beauty studio",
        photo: danchePhoto,
      },
    ],
  },

  faq: {
    eyebrow: "Questions",
    title: "Frequently asked questions",
    items: [
      {
        q: "How much does it cost?",
        a: "The first 30 days are free. After that it's from 1500 MKD a month with SMS messages included, so there's no separate charge for each message sent. We'll tell you the exact price for your practice when we get in touch, with no obligation.",
      },
      {
        q: "Is Appointzy software for dental practices?",
        a: "Yes, but not only for them. Appointzy is appointment scheduling software for dental and physiotherapy practices, beauty studios and other private practices. Dental practices also get a dental chart: findings, treatments, notes and history for every tooth.",
      },
      {
        q: "What if we already use another program?",
        a: "No problem. During setup we enter your existing appointments together, so you work with a full calendar from day one.",
      },
      {
        q: "Is it hard to learn?",
        a: "No. If you can use Viber, you can use Appointzy. Adding an appointment takes about ten seconds, and everything else happens on its own.",
      },
      {
        q: "Do patients have to install anything?",
        a: "No. Patients get a regular SMS. They don't need an app or an internet connection.",
      },
      {
        q: "What happens to the appointments in our notebook?",
        a: "During setup we enter your existing appointments together. From day one you work with a full calendar.",
      },
      {
        q: "Does it work on a phone?",
        a: "Yes. Appointzy opens in the browser on any phone, tablet or computer, with no installation.",
      },
      {
        q: "Does Appointzy have an AI assistant?",
        a: "Yes. You write what you need, the way you would to a colleague, and the AI assistant books, edits, moves and cancels appointments. It only offers times that are free.",
      },
      {
        q: "Who sends the reminders?",
        a: "The system does, automatically, the day before the appointment. You just enter the appointment, nothing more.",
      },
    ],
  },

  cta: {
    eyebrow: "Get started",
    titleBefore: "Start ",
    titleHighlight: "today",
    text: "Leave your phone, we call you the same working day and show you how it works in 15 minutes. No commitment, no card.",
    checklist: [
      "30 days free, then from 1500 MKD a month",
      "SMS messages are included in the price",
      "We enter your existing appointments together",
      "Support from a local team",
    ],
  },

  footer: {
    about:
      "Appointment scheduling and SMS reminder software for dental, physiotherapy and other private practices. Made in North Macedonia.",
    rights: "© 2026 Appointzy. All rights reserved.",
  },
};
