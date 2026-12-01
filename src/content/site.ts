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

  /**
   * Whether the blog is on the site. Off, its pages answer 404 and it leaves the nav, footer, sitemap and RSS;
   * the nav shows a CV link in its place. The posts stay in src/content/posts.
   */
  blog: false as boolean,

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
      "Senne Cools is a full-stack developer and Applied Computer Science student at Odisee, in Belgium, looking for an internship from February 2027. He builds web apps, and graphics and game projects in his own time.",
    hero: {
      eyebrow: "Looking for an internship · Feb 2027",
      title: ["Full-stack", "developer"],
      intro: "I study Applied Computer Science at Odisee and build web apps with React, Next.js and TypeScript. I graduate in 2027.",
      photoAlt: "Senne Cools smiling on a rocky hilltop, with Athens and its hills in the background.",
    },
    about: {
      lead: "I’m Senne, an Applied Computer Science student at Odisee and a student developer at Beyond Talent.",
      text: "There I built the system the recruiters work in every day, from the first sketch to production, and I still work on it. In my own time I build other things: a game engine from scratch, a 3D renderer for PyTorch and a Minecraft mod with more than 11,000 downloads.",
      photoAlt: "Senne Cools leaning on a snowy railing at a mountain viewpoint, with clouds behind him.",
      facts: [
        { label: "Code", value: "TypeScript, Rust, Java, Python" },
        { label: "Web", value: "React, Next.js, PostgreSQL" },
        { label: "Languages", value: "Dutch, English" },
      ],
    },
    contact: {
      text: "For an internship, a project or a question about something I built: write in Dutch or English. I usually reply within a few days.",
      availability: "Available for an internship from 15 February to 28 May 2027, Monday to Thursday, on site around Mechelen, Lier, Leuven or Antwerp.",
    },
    blog: {
      intro: "Project updates, things I learned and the decisions behind them.",
    },
  },
  nl: {
    location: "België",
    description:
      "Senne Cools is full-stack developer en student Toegepaste Informatica aan Odisee, in België, op zoek naar een stage vanaf februari 2027. Hij bouwt webapps, en in zijn vrije tijd graphics- en gameprojecten.",
    hero: {
      eyebrow: "Op zoek naar een stage · feb 2027",
      title: ["Full-stack", "developer"],
      intro: "Ik studeer Toegepaste Informatica aan Odisee en bouw webapps met React, Next.js en TypeScript. In 2027 studeer ik af.",
      photoAlt: "Senne Cools lachend op een rotsige heuvel, met Athene en de heuvels op de achtergrond.",
    },
    about: {
      lead: "Ik ben Senne, student Toegepaste Informatica aan Odisee en student developer bij Beyond Talent.",
      text: "Daar bouwde ik het systeem waarin de recruiters elke dag werken, van de eerste schets tot productie, en ik werk er nog altijd aan. In mijn vrije tijd bouw ik andere dingen: een game-engine van nul, een 3D-renderer voor PyTorch en een Minecraft-mod met meer dan 11.000 downloads.",
      photoAlt: "Senne Cools leunend op een besneeuwde reling op een uitkijkpunt in de bergen, met wolken achter hem.",
      facts: [
        { label: "Code", value: "TypeScript, Rust, Java, Python" },
        { label: "Web", value: "React, Next.js, PostgreSQL" },
        { label: "Talen", value: "Nederlands, Engels" },
      ],
    },
    contact: {
      text: "Voor een stage, een project of een vraag over iets wat ik bouwde: schrijf gerust in het Nederlands of het Engels. Meestal antwoord ik binnen een paar dagen.",
      availability: "Beschikbaar voor een stage van 15 februari tot 28 mei 2027, maandag tot donderdag, op locatie in de regio Mechelen, Lier, Leuven of Antwerpen.",
    },
    blog: {
      intro: "Projectupdates, wat ik leerde en de keuzes erachter.",
    },
  },
};

export function getSiteText(locale: Locale): SiteText {
  return siteText[locale];
}
