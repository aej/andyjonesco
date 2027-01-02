export const SITE_URL = "https://andyjones.co";

export const SITE_PROFILE = {
  name: "Andy Jones",
  role: "Principal Engineer at Fanatics",
  email: "contact@andyjones.co",
  tagline:
    "Principal Engineer at Fanatics working on distributed systems and AI-native product engineering. Independent projects include Folio, One Big Album and Glowjar.",
  intro:
    "I’m a software engineer who loves building things. Lately, I’ve been exploring how AI coding agents can help me turn ideas into working software.",
  links: {
    github: "https://github.com/aej",
    linkedin: "https://www.linkedin.com/in/andy-jones-111/",
  },
} as const;

export type ProjectLink = {
  label: string;
  href: string;
  ariaLabel?: string;
};

export type ProjectItem = {
  name: string;
  icon: string;
  description: string;
  status?: string;
  links: ProjectLink[];
};

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    name: "Folio",
    icon: "/folio.png",
    description:
      "Read stories in Italian, Spanish or English. Tap a word for its meaning in context and save it for practice.",
    links: [
      { label: "Try Folio", href: "https://learnwithfolio.com/" },
      {
        label: "App Store",
        href: "https://apps.apple.com/gb/app/folio-learn-with-stories/id6847757413",
      },
    ],
  },
  {
    name: "One Big Album",
    icon: "/one-big-album.svg",
    description:
      "Collect photos and videos from weddings, birthdays and trips. Guests can contribute through a link or QR code without an app or account.",
    status: "Live",
    links: [{ label: "Create an album", href: "https://onebigalbum.com/home" }],
  },
  {
    name: "Glowjar",
    icon: "/glowjar.png",
    description:
      "Save one good moment each day, alone or with friends. Open the jar on New Year’s Eve to read the year back together.",
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/gb/app/glowjar/id6852727275",
        ariaLabel: "Glowjar on the App Store",
      },
    ],
  },
];

export type CareerSummaryItem = {
  period: string;
  role: string;
};

export const CAREER_SUMMARY: CareerSummaryItem[] = [
  { period: "Mar 2026 – present", role: "Principal Engineer · Fanatics" },
  {
    period: "Nov 2024 – Feb 2026",
    role: "Senior Staff Software Engineer · Fanatics",
  },
  { period: "Sep 2023 – Nov 2024", role: "Contractor · Fanatics" },
  { period: "2022 – 2023", role: "Co-founder · Fern Technologies" },
];

export type WorkEntry = {
  name: string;
  logo: string;
  id?: string;
  heading?: string;
  paragraphs: string[];
  roles?: string[];
};

export const WORK_ENTRIES: WorkEntry[] = [
  {
    name: "Fanatics",
    logo: "/fanatics.png",
    heading: "Fanatics",
    paragraphs: [
      "I help teams decide how to build real-time commerce features and write the code behind them. I work with engineers on the architecture of the distributed systems that support those features.",
      "I use coding agents to explore implementation options and automate repetitive development tasks. I review the changes, test edge cases and check the result against the original product problem.",
    ],
    roles: [
      "Principal Engineer · March 2026 – present",
      "Senior Staff Software Engineer · November 2024 – February 2026",
      "Contractor · September 2023 – November 2024",
    ],
  },
  {
    name: "Fern",
    logo: "/fern-logo.svg",
    id: "fern",
    heading: "Fern Technologies · Co-founder · 2022–23",
    paragraphs: [
      "We started Fern to explore how teams organise UX research. I interviewed prospective customers at length to understand where they struggled, built an MVP and explored fundraising. The project stayed at the exploratory stage.",
    ],
  },
  {
    name: "Coconut",
    logo: "/coconut-logo.svg",
    paragraphs: [
      "An accounting and tax platform for freelancers and self-employed",
    ],
  },
  {
    name: "Vimr",
    logo: "/vimr-logo.webp",
    paragraphs: [
      "A cash-management solution for businesses wanting to unlock higher credit limits through smarter insights",
    ],
  },
  {
    name: "Growth Street",
    logo: "/growth-street-logo.png",
    paragraphs: ["Fast and flexible overdrafts for growing businesses"],
  },
  {
    name: "Leto",
    logo: "/leto-logo.webp",
    paragraphs: ["Startup studio building innovative technology products"],
  },
  {
    name: "Brightblue Consulting",
    logo: "/brightblue-consulting-logo.jpeg",
    paragraphs: [
      "A consultancy helping companies evaluate their marketing spend.",
    ],
  },
];

export function canonicalUrl(path: string): string {
  return new URL(path, SITE_URL).href;
}

export function markdownPathForRoute(path: string): string {
  const normalized = path === "/" ? "/" : path.replace(/\/+$/, "");
  return normalized === "/" ? "/index.md" : `${normalized}.md`;
}

export function markdownUrlForRoute(path: string): string {
  return new URL(markdownPathForRoute(path), SITE_URL).href;
}
