/* All site copy, links and facts. Edit text here, not in the pages. */

export const company = {
  name: "WEIRDSOFT",
  legalName: "WEIRDSOFT LTD",
  tagline: "Websites, software and Discord tools that just work.",
  summary:
    "A small software studio in London. Clear plans, clean code, and support that does not vanish after launch.",
  /* TODO: confirm this mailbox exists (was hello@weirdsoft.io on the old site) */
  email: "hello@weirdsoft.co.uk",
  location: "London, UK",
  founded: "2022",
  url: "https://weirdsoft.co.uk",
};

export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Products", href: "/products" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/* TODO: replace "#" with real profile URLs. Entries with "#" are hidden. */
export const socials = [
  { label: "X", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "GitHub", href: "#" },
].filter((s) => s.href !== "#");

export const services = [
  {
    title: "Web development",
    short: "Sites, web apps and e-commerce.",
    description:
      "Fast, modern websites and web apps. From landing pages to full platforms, built to load quick and rank well.",
    points: [
      "Websites and landing pages",
      "Web apps and dashboards",
      "E-commerce",
    ],
  },
  {
    title: "Software development",
    short: "APIs, back ends and automation.",
    description:
      "Custom software that fits how your business works. APIs, back ends, automation and internal tools.",
    points: [
      "APIs and back ends",
      "Automation and integrations",
      "Internal tools",
    ],
  },
  {
    title: "Discord development",
    short: "Bots, dashboards and tooling.",
    description:
      "Bots, dashboards and integrations for Discord communities of any size. We run our own at scale.",
    points: ["Custom bots", "Bot dashboards", "Community tooling"],
  },
];

export const process = [
  {
    title: "Talk",
    text: "You tell us the problem, in plain words.",
  },
  {
    title: "Plan",
    text: "We send a clear scope and timeline.",
  },
  {
    title: "Build",
    text: "Weekly demos, so there are no surprises.",
  },
  {
    title: "Run",
    text: "We stay to fix, update and improve.",
  },
];

export type Product = {
  slug: string;
  name: string;
  url: string;
  domain: string;
  tagline: string;
  description: string;
  tags: string[];
  features: string[];
  stat?: string;
};

export const products: Product[] = [
  {
    slug: "ccbot",
    name: "Custom Commands",
    url: "https://ccbot.app",
    domain: "ccbot.app",
    tagline: "The no-code way to build Discord commands.",
    description:
      "Build custom slash commands for your Discord server in a dashboard. No code needed, and they go live right away.",
    tags: ["Discord bot", "Free plan"],
    features: [
      "Custom slash commands, built in a dashboard",
      "Start with no code, add real logic when you need it",
      "Scheduled tasks that run on their own",
      "Granular permissions, audit trail and backups",
    ],
  },
  {
    slug: "makeown",
    name: "Makeown",
    url: "https://makeown.cc",
    domain: "makeown.cc",
    tagline: "Unlimited custom commands for your Discord server.",
    description:
      "Send text replies, drop rich embeds, give or remove roles, all from a simple dashboard.",
    tags: ["Discord bot"],
    features: [
      "Text and embed commands",
      "Role commands to give or remove roles",
      "Auto triggers that react to messages",
      "Simple web dashboard",
    ],
    stat: "Trusted by 23,000+ servers",
  },
];

export const stats = [
  { value: company.founded, label: "Founded in London" },
  { value: "3", label: "Things we build: web, software, Discord" },
  { value: String(products.length), label: "Products we run" },
  { value: "23k+", label: "Servers using our bots" },
];

export const about = {
  intro:
    "WEIRDSOFT is a small software studio. We build websites, web apps, custom software and Discord tools, for businesses and for ourselves.",
  body: [
    "We started in London in 2022. Since then we have built for the web, for business, and for Discord, where our own products now serve thousands of servers.",
    "Running our own products keeps us honest. We know what it takes to ship software, keep it fast, and keep it working long after launch. We bring that to every project.",
  ],
};

export const faq = [
  {
    q: "What do you build?",
    a: "Websites, web apps, custom software, APIs, automation and Discord bots. If it runs on the web, we can likely build it.",
  },
  {
    q: "How do I start a project?",
    a: "Email us with a few lines about what you need. We reply with next steps.",
  },
  {
    q: "How do I get help with one of your products?",
    a: "Use the support links on the product's own site first. If you cannot find an answer, email us and we will point you the right way.",
  },
  {
    q: "Are your products free?",
    a: "Both are free to add. Custom Commands also has paid plans for bigger servers. Check each product's site for current plans.",
  },
  {
    q: "Where are you based?",
    a: "London, UK.",
  },
];
