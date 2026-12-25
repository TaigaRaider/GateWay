// All site copy and facts live here. Edit this file to update the site.
// A field set to `null` is still unknown, and its section stays hidden until it
// has text. Never replace one with a made-up fact.

export const PERSON = {
  name: "Adetunji Timothy Ojo",
  /** The same name in the other order, so Google connects both. */
  alternateName: "Ojo Adetunji Timothy",
  role: "Full-stack engineer",
  city: "Abuja",
  email: "o.adetunjitimothy@gmail.com",
  whatsappDisplay: "0807 369 3233",
  whatsappIntl: "2348073693233",
  github: "https://github.com/TaigaRaider",
  linkedin: "https://www.linkedin.com/in/adetunjiojo",
  /** Path or URL of the CV PDF. While null, the CV link is hidden. */
  cvUrl: null as string | null,
  /** Shows the "Taking new projects" line in the hero. */
  available: true,
};

export const whatsappLink = (text = "Hi Timothy, I found your site and I'd like to talk about a project.") =>
  `https://wa.me/${PERSON.whatsappIntl}?text=${encodeURIComponent(text)}`;

export const ROLE_LINE =
  "I translate requirement-elicitation data into clear, consistent UML class diagrams, then build the frontend, backend and database schema that solve the frustration behind them — for my clients and for myself.";

export const PROOF = [
  { big: "BSc", small: "Software Engineering, Nile University of Nigeria (300 level)" },
  { big: "5", small: "projects shipped, 4 of them live" },
  { big: "Full stack", small: "React, Node.js / Express, Python, SQL" },
  { big: "WAT", small: "Abuja, Nigeria · replies on WhatsApp and email" },
];

export type Project = {
  slug: string;
  title: string;
  /** The title Google shows: the name plus what the project is. Falls back to `title`. */
  seoTitle?: string;
  summary: string;
  year: string | null;
  tags: string[];
  img: string;
  imgW: number;
  imgH: number;
  imgAlt: string;
  /** The one full-width project. It also needs a phone screenshot (390 by 844 shape). */
  featured?: boolean;
  phoneImg?: string;
  /** A second picture, shown below the first on the case-study page only. */
  more?: { img: string; imgW: number; imgH: number; imgAlt: string; caption: string };
  /** Leave out while the repository is private: visitors would only see an error. */
  repo?: string;
  live?: string;
  /** Short note under the buttons, such as a slow start or "not in the app stores yet". */
  liveNote?: string;
  /** Case-study sections. A null section stays hidden until it has text. */
  /** What was frustrating, and for whom? */
  problem: string | null;
  /** What did you do yourself: requirements, UML, frontend, backend, database? */
  role: string | null;
  /** The key parts, and one decision you'd defend. */
  built: string | null;
  /** One real outcome: users, time saved, a grade, client feedback. */
  result: string | null;
};

export const PROJECTS: Project[] = [
  {
    slug: "the-tabloid",
    title: "The Tabloid",
    seoTitle: "The Tabloid: anonymous bulletin board app",
    summary: "An anonymous bulletin board: open and private rooms, @mentions, and notes that anyone can add a thought to.",
    year: "2026",
    tags: ["React", "Node.js", "Express", "SQLite"],
    img: "/images/tabloid-board.webp",
    imgW: 2400,
    imgH: 1350,
    imgAlt: "The Tabloid's open Lobby, with rooms on the left and coloured notes on the board",
    phoneImg: "/images/tabloid-board-phone.webp",
    featured: true,
    live: "https://thetabloid.vercel.app",
    problem: "Anyone who wanted to explain something needed a space to do it anonymously, and to build on each other's ideas without putting their names to them.",
    role: "I built all of it myself, from the React frontend to the Express backend and the database.",
    built: "A shared board of notes, with an open Lobby plus public and private rooms. People post under a handle instead of their name, @mention each other, and add thoughts to other people's notes. Shared notes are protected too: once others have written on one, its author can't delete it until at least half of them agree.",
    result: null,
  },
  {
    slug: "tabloid-mobile",
    title: "Tabloid Mobile",
    summary: "The Tabloid as a phone app: one C# codebase for Android and iPhone, on the same live board as the website.",
    year: "2026",
    tags: [".NET MAUI", "C#", "XAML"],
    img: "/images/tabloid-mobile.webp",
    imgW: 2400,
    imgH: 1350,
    imgAlt: "Three Tabloid Mobile screens: an open note with its replies, the Lobby, and the colour wheel",
    liveNote: "It isn't in the app stores yet.",
    problem: "The Tabloid started as a website. Tabloid Mobile brings the same board to phones as an app of its own, so people can explain something or answer someone from wherever they are.",
    role: "I built all of it myself: the screens in XAML, the C# behind them, and the connection to The Tabloid's API.",
    built: "People can sign in, read and search the Lobby and their spaces, post notes, add thoughts, and see every note that mentions them. Each person writes in their own colour, picked from a colour wheel. I kept everything that isn't a screen in its own C# library, so it can be tested against the real API without a phone.",
    result: null,
  },
  {
    slug: "iams",
    title: "IAMS",
    seoTitle: "IAMS: internship management system",
    summary: "An internship application and management system that follows a student from applying, through interviews and offers, to their first tasks as an intern.",
    year: "2026",
    tags: ["React", "Node.js", "Express", "SQLite"],
    img: "/images/iams.webp",
    imgW: 2016,
    imgH: 1134,
    imgAlt: "IAMS admin dashboard with sample data: application counts, recent applicants and applications by department",
    repo: "https://github.com/TaigaRaider/IAMS",
    live: "https://iams-kkf9.onrender.com/",
    liveNote: "The live site may take a minute or two to wake up.",
    problem: "Internships needed one place where students can apply and follow their status, and where teams can review every candidate.",
    role: "I built the backend: the Express API, the database, sign-in and file uploads. My teammate, Olufikayo Sharon Amos, built the frontend.",
    built: "Three connected dashboards. Applicants apply for roles and respond to offers. Admins review applications, schedule interviews and negotiate offers. Once a hire is confirmed, the applicant's account becomes an intern account, with an onboarding checklist, documents and tasks.",
    result: "Crown Interactive will soon start using IAMS to manage its internships.",
  },
  {
    slug: "rainboard",
    title: "RainBoard",
    seoTitle: "RainBoard: weather dashboard in React",
    summary: "A weather dashboard that tells you, at a glance, whether today is a day to stay in.",
    year: "2026",
    tags: ["React", "CSS"],
    img: "/images/rainboard.webp",
    imgW: 1520,
    imgH: 1800,
    imgAlt: "RainBoard showing 25 degrees and light rain in Abuja, with hourly weather below",
    repo: "https://github.com/TaigaRaider/RainBoard",
    live: "https://rain-board-mauve.vercel.app/",
    problem: "Checking the weather had too much friction. I wanted the answer on one screen, as soon as you search for a city.",
    role: "I built everything on top of a weather API: the data fetching, the interface and the design.",
    built: "One dashboard with the current conditions, an hourly forecast and the days ahead. You can switch units, and it remembers your recent cities. The background colours change with the weather, so you get a feel for the day before you read a number.",
    result: null,
  },
  {
    slug: "campus-cup",
    title: "Campus-Cup",
    seoTitle: "Campus-Cup: campus sports league manager",
    summary: "An intramural sports league manager built to raise student participation and trust in campus leagues.",
    year: "2026",
    tags: ["Python", "Textual"],
    img: "/images/campus-cup-dashboard.webp",
    imgW: 2000,
    imgH: 1261,
    imgAlt: "Campus-Cup's admin dashboard in the terminal with demo data: totals for users, teams, leagues and matches, and a table of recent matches",
    more: {
      img: "/images/campus-cup-classes.webp",
      imgW: 2000,
      imgH: 1250,
      imgAlt: "Class diagram of Campus-Cup: users, players and officials, and how teams, matches and leagues connect",
      caption: "Class diagram: how the people, teams, matches and leagues connect.",
    },
    repo: "https://github.com/TaigaRaider/campus-cup",
    problem: "Campus sport had no single home. This school project set out to be a hub for everything about campus sports, from managing activities to the discussion around them.",
    role: "I translated UML diagrams and user interview data into Python classes with their own attributes and methods, then designed the interface that runs on them.",
    built: "An object-oriented model of players, officials, teams, leagues and matches, and a terminal interface made with Textual. People can sign in, browse leagues, teams and matches, and open each one for its details.",
    result: null,
  },
  {
    slug: "calc",
    title: "Calc",
    seoTitle: "Calc: online scientific calculator",
    summary: "An online scientific calculator, and my first step into JavaScript and web development.",
    year: null,
    tags: ["HTML", "CSS", "JavaScript"],
    img: "/images/calculator.webp",
    imgW: 1920,
    imgH: 1200,
    imgAlt: "Calc working out 12 times (3 + 4) as 84",
    repo: "https://github.com/TaigaRaider/CACA",
    live: "https://cucurella.vercel.app",
    problem: "I was new to JavaScript and wanted a real project to sharpen my skills on, not only exercises.",
    role: "I built it as my entry into JavaScript and web development.",
    built: "A calculator that runs in the browser, with brackets, powers, square roots, logarithms and trigonometry in degrees. It replaces a repeated operator instead of stacking it, and shows a clear message when a sum doesn't make sense.",
    result: null,
  },
];

/** True once a project has any case-study text to read. */
export const hasCaseStudy = (p: Project) => Boolean(p.problem || p.role || p.built || p.result);

export const SERVICES = [
  {
    title: "Web apps and dashboards",
    desc: "React and Next.js interfaces wired to your real data, built to work on the phone your customers already use.",
    ask: "I need a web app or dashboard.",
    page: { href: "/web-apps", label: "More about web apps" },
  },
  {
    title: "Cross-platform mobile apps",
    desc: "One app for Android and iPhone from a single C# codebase, built with .NET MAUI and XAML.",
    ask: "I need a mobile app.",
    page: { href: "/mobile-apps", label: "More about mobile apps" },
  },
  {
    title: "Backends, APIs and databases",
    desc: "Node.js and Express APIs on a database schema designed from your requirements, not patched on later.",
    ask: "I need a backend, API or database.",
  },
  {
    title: "Requirements and system design",
    desc: "I interview you and your users, then hand back UML class diagrams and a build plan you can check before any code is written.",
    ask: "I need help turning requirements into a system design.",
  },
  {
    title: "Voice-over and voice acting",
    desc: "A second craft: voice for ads, characters and narration.",
    ask: "I'd like to book you for a voice-over.",
    href: "/voice",
  },
];

export type ServicePageContent = {
  /** The title Google shows. The person's name is added after it. */
  title: string;
  description: string;
  heading: string;
  intro: string;
  /** Completes "Hi Timothy, …" in the WhatsApp message. */
  ask: string;
  included: { title: string; text: string }[];
  /** Projects with this tag are shown as examples. */
  tag: string;
  workTitle: string;
  choose: { title: string; text: string[]; href: string; link: string };
};

export const WEB_PAGE: ServicePageContent = {
  title: "Web app and dashboard developer in Abuja",
  description: "Web apps and dashboards built in Abuja with React, Next.js and Node.js, on a database designed from your requirements. See examples and ask for a price.",
  heading: "Web app and dashboard developer in Abuja",
  intro: "I turn a messy process into one web app your team or customers can open from a link: the interface, the API behind it and the database underneath.",
  ask: "I need a web app or dashboard.",
  included: [
    { title: "An interface people can use", text: "Built with React and Next.js, and designed for the phone your customers already use as well as the desktop." },
    { title: "A backend and a database", text: "A Node.js and Express API on an SQL database, with the tables designed from your requirements, not patched on later." },
    { title: "A plan you can check first", text: "I interview you and your users, then draw UML class diagrams. You can correct the plan before any code is written." },
  ],
  tag: "React",
  workTitle: "Web apps I've built",
  choose: {
    title: "Web app or mobile app?",
    text: [
      "A web app suits you when people should be able to open it from a link, on any device, without installing anything. Dashboards, booking and application systems, and internal tools usually fit here.",
      "A mobile app suits you when people will use it every day, or when it needs the phone itself: the camera, notifications, or working without a connection.",
    ],
    href: "/mobile-apps",
    link: "See how I build mobile apps",
  },
};

export const MOBILE_PAGE: ServicePageContent = {
  title: ".NET MAUI mobile app developer in Abuja",
  description: "Android and iPhone apps from a single C# codebase, built in Abuja with .NET MAUI and XAML. See how a project goes and ask for a price.",
  heading: "Mobile app developer in Abuja, building with .NET MAUI",
  intro: "I build one app for Android and iPhone from a single C# codebase, so you don't pay for the same app to be written twice.",
  ask: "I need a mobile app.",
  included: [
    { title: "One codebase, both phones", text: ".NET MAUI is Microsoft's framework for cross-platform apps. The logic is written once in C#, the screens in XAML, and most of it is shared between Android and iPhone." },
    { title: "The backend it talks to", text: "Most apps need somewhere to keep accounts and data. I can build the API and the database as part of the same project." },
    { title: "A plan you can check first", text: "I write your requirements down in plain words, then model them as UML class diagrams, so we agree on the app before I build it." },
  ],
  tag: ".NET MAUI",
  workTitle: "Mobile apps I've built",
  choose: {
    title: "Do you need a mobile app?",
    text: [
      "A mobile app is worth it when people will use it every day, or when it needs the phone itself: the camera, notifications, or working without a connection.",
      "If people will only visit now and then, a web app is often the better start. It opens from a link, there is nothing to install, and there is no app store review to wait for.",
    ],
    href: "/web-apps",
    link: "See how I build web apps",
  },
};

/** What Timothy is studying now. Study, not services: don't present it as paid work. */
export const LEARNING = [
  { title: "Software Engineering", text: "I'm in 300 level of a BSc in Software Engineering at Nile University of Nigeria, in Abuja." },
  { title: "Machine learning", text: "I'm studying machine learning in Python, starting with linear and logistic regression models in scikit-learn, with NumPy and pandas to prepare the data." },
];

export const PROCESS = [
  { title: "Problem", desc: "We talk through what's frustrating you and who it affects. I write the requirements down in plain words you can correct." },
  { title: "Model", desc: "I turn those requirements into UML class diagrams and a database schema, so we agree on the shape before building it." },
  { title: "Build", desc: "Frontend, backend and database, shipped in small working pieces you can click through as they land." },
  { title: "Peace", desc: "It's deployed, documented and handed over. You stop thinking about the problem." },
];

export const TIMELINE = [
  { period: "Now", title: "Freelance full-stack engineer", note: "Building web systems for clients while completing a BSc in Software Engineering at Nile University of Nigeria. Also studying machine learning, starting with linear and logistic regression." },
  { period: "2026", title: "Tabloid Mobile, IAMS, The Tabloid, RainBoard and Campus-Cup", note: "A phone app, an internship management system, an anonymous bulletin board, a live weather dashboard and a campus sports league manager." },
  { period: "Earlier", title: "Foundations", note: "JavaScript, HTML and CSS from first principles: building the small things properly." },
];

export const STACK = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML and CSS", "Accessible, responsive UI"] },
  { group: "Mobile", items: [".NET MAUI", "XAML", "C#"] },
  { group: "Backend", items: ["Node.js", "Express", "Python", "REST API design"] },
  { group: "Data and design", items: ["SQL and data modelling", "UML class diagrams", "Requirements elicitation"] },
  { group: "Shipping", items: ["Git and GitHub", "Vercel"] },
  { group: "Machine learning", items: ["Linear and logistic regression", "Python", "scikit-learn", "NumPy", "pandas"] },
];

/** Only real, permitted quotes. The section is hidden while this is empty. */
export const TESTIMONIALS: { quote: string; name: string; role: string }[] = [];

export const VOICE = {
  intro: "Alongside engineering, I work as a voice-over artist and voice actor.",
  /** e.g. ["Radio and TV ads", "Animation characters", "Narration"]. Hidden while null. */
  kinds: null as string[] | null,
  /** Accents and languages. Hidden while null. */
  range: null as string | null,
  /** Demo reels: put MP3 files in /public/voice and list them here. */
  reels: [{ title: "Christmas jingle", src: "/voice/christmas-jingle.mp3" }] as { title: string; src: string }[],
  /** The clip behind "Press to hear me" on the home page. `wave` is the real loudness of the clip, 0 to 100. */
  sample: {
    title: "Christmas jingle",
    src: "/voice/christmas-jingle.mp3",
    seconds: 28,
    // prettier-ignore
    wave: [6, 18, 20, 22, 37, 60, 45, 49, 44, 38, 86, 15, 63, 62, 61, 30, 12, 12, 56, 77, 60, 58, 80, 65, 61, 69, 54, 100, 75, 80, 50, 21, 30, 78, 67, 70, 42, 87, 66, 85, 45, 64, 52, 34, 15, 27, 57, 72, 60, 55, 72, 87, 31, 19, 17, 32, 94, 67, 70, 54, 63, 20, 64, 61, 80, 59, 26, 20, 33, 53, 67, 60, 72, 52, 38, 84, 65, 54, 19, 23, 28, 33, 99, 93, 67, 24, 46, 63, 61, 66, 71, 65, 51, 36, 23, 15],
  },
};
