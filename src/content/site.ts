import type { Localized } from "@/content/types";
import type { Locale } from "@/i18n/config";

/**
 * Everything personal on the site lives here: facts that read the same in every language in
 * `site`, and the text per language in `siteText`.
 * Leave a fact out until it is real: nothing in [brackets] should ever reach the page.
 */
export const site = {
  name: "Senne Cools",
  /** Used for RSS, the sitemap and social cards. NEXT_PUBLIC_SITE_URL overrides it. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sennerd.com",
  email: "sennecools2004@gmail.com",

  links: {
    github: "https://github.com/sennecools",
    linkedin: "https://www.linkedin.com/in/senne-cools/",
    /** A CV per language in /public; the CV links switch on once the file exists. */
    cv: { en: "/senne-cools-cv-en.pdf", nl: "/senne-cools-cv-nl.pdf" },
  },

  photos: {
    hero: "/about/hero.jpg",
    about: "/about/about.jpg",
  },

  /** The contact form's options. Their labels per language are in the dictionary. */
  contactReasons: ["internship", "project", "hi"] as const,
} as const;

export type ContactReason = (typeof site.contactReasons)[number];

type SiteText = {
  location: string;
  description: string;
  hero: { eyebrow: string; title: string[]; intro: string; photoAlt: string };
  about: { lead: string; text: string; photoAlt: string; facts: { label: string; value: string }[] };
  /** `availability`: one short line under the contact text, e.g. when you are free for an internship. Leave it out until it is real. */
  contact: { text: string; availability?: string };
  blog: { intro: string };
};

const siteText: Localized<SiteText> = {
  en: {
    location: "Belgium",
    description:
      "Senne Cools is a freelance full-stack developer in Belgium and an Applied Computer Science student at Odisee. He builds and maintains web apps, and writes graphics and game tooling on the side.",
    hero: {
      eyebrow: "Freelance · Belgium",
      title: ["Full-stack", "developer"],
      intro: "I build web apps and keep them running after launch. I study Applied Computer Science at Odisee and graduate in 2027.",
      photoAlt: "Senne Cools smiling on a rocky hilltop, with Athens and its hills in the background.",
    },
    about: {
      lead: "I like owning a system end to end: the data model, the interface, the deploy and the fix when something breaks.",
      text: "My largest project is Beyond Talent’s applicant tracking system, which I took from first sketch to production and still maintain. Alongside client work I build my own tools: a 3D renderer for PyTorch, a modpack updater in Rust and a Minecraft mod with more than 10,000 downloads.",
      photoAlt: "Senne Cools leaning on a snowy railing at a mountain viewpoint, with clouds behind him.",
      facts: [
        { label: "Code", value: "TypeScript, Rust, Java, Python" },
        { label: "Web", value: "React, Next.js, PostgreSQL" },
        { label: "Languages", value: "Dutch, English" },
      ],
    },
    contact: {
      text: "For an internship, a freelance project or a question about something I built: write in Dutch or English. I usually reply within a few days.",
    },
    blog: {
      intro: "Project updates, things I learned and the decisions behind them.",
    },
  },
  nl: {
    location: "België",
    description:
      "Senne Cools is freelance full-stack developer in België en student Toegepaste Informatica aan Odisee. Hij bouwt en onderhoudt webapps, en schrijft daarnaast graphics- en gametools.",
    hero: {
      eyebrow: "Freelance · België",
      title: ["Full-stack", "developer"],
      intro: "Ik bouw webapps en blijf ze onderhouden als ze live staan. Ik volg Toegepaste Informatica aan Odisee en studeer af in 2027.",
      photoAlt: "Senne Cools lachend op een rotsige heuvel, met Athene en de heuvels op de achtergrond.",
    },
    about: {
      lead: "Ik neem een project het liefst van begin tot eind voor mijn rekening: het datamodel, de interface, de deploy en de fix als er iets misloopt.",
      text: "Mijn grootste project is het rekruteringssysteem van Beyond Talent, dat ik van eerste schets tot productie bracht en nog altijd onderhoud. Naast klantwerk bouw ik mijn eigen tools: een 3D-renderer voor PyTorch, een modpack-updater in Rust en een Minecraft-mod met meer dan 10.000 downloads.",
      photoAlt: "Senne Cools leunend op een besneeuwde reling op een uitkijkpunt in de bergen, met wolken achter hem.",
      facts: [
        { label: "Code", value: "TypeScript, Rust, Java, Python" },
        { label: "Web", value: "React, Next.js, PostgreSQL" },
        { label: "Talen", value: "Nederlands, Engels" },
      ],
    },
    contact: {
      text: "Voor een stage, een freelanceproject of een vraag over iets wat ik bouwde: schrijf gerust in het Nederlands of het Engels. Meestal antwoord ik binnen een paar dagen.",
    },
    blog: {
      intro: "Projectupdates, wat ik leerde en de keuzes erachter.",
    },
  },
};

export function getSiteText(locale: Locale): SiteText {
  return siteText[locale];
}
