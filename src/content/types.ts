import type { Locale } from "@/i18n/config";

/** A value in every language the site is published in. */
export type Localized<T> = Record<Locale, T>;

/** Text that reads the same in every language (a name, a version), or differs per language. */
export type Text = string | Localized<string>;

/** Pick the value for one language. */
export function pick<T>(value: T | Localized<T>, locale: Locale): T {
  if (value !== null && typeof value === "object" && !Array.isArray(value) && locale in value) {
    return (value as Localized<T>)[locale];
  }
  return value as T;
}

/** The kind of a project link decides its button label, in every language. */
export type LinkKind = "site" | "source" | "demo" | "releases" | "modrinth";

/** The glyph before a project's stack line; it says what kind of thing the project is. Drawn in src/components/icon.tsx. */
export type ProjectIcon = "users" | "window" | "kanban" | "globe" | "planet" | "cube" | "pickaxe" | "terminal";

/** A project as written in `src/content/projects`, with its text in every language. */
export type ProjectSource = {
  /** URL segment: /work/<slug> */
  slug: string;
  title: string;
  /** What kind of thing it is, e.g. "Web app". Read out with the icon; typed out on the case-study head. */
  kind: Text;
  icon: ProjectIcon;
  /** Card text: one or two sentences, at most 105 characters in every language, so cards clamp evenly at 3 lines. */
  summary: Localized<string>;
  /** Lead paragraph on the case-study page. */
  intro: Localized<string>;
  role: Text;
  year: string;
  status: Text;
  /** 2–4 names joined by " · ", e.g. "Rust · Vulkan". Shown on cards, rows, the featured block and the case-study facts. */
  stack: string;
  /**
   * Where it appears on the home page:
   * "featured" (one, shown large), "strand" (three cards), "index" (the list underneath).
   */
  placement: "featured" | "strand" | "index";
  /** First link is the primary action. */
  links: { kind: LinkKind; href: string }[];
  /** Modrinth project slug: "{downloads}" in the text is filled with its live download count. */
  modrinth?: string;
  /** Image in /public, e.g. "/projects/packctl/cover.png". Without one (and with at most one gallery image) the case study shows no cover block. */
  cover?: string;
  coverAlt?: Localized<string>;
  /** Short line under the cover in the slideshow; one or two lines at most. */
  coverCaption?: Localized<string>;
  /** The screenshots show made-up test data, not real people: a small label on the images says so. */
  testData?: boolean;
  context: Localized<string[]>;
  built: Localized<string[]>;
  /** Only for a stack choice worth explaining; the stack line already lists the technology. */
  stackRows?: { label: Text; value: Text }[];
  /** Leave empty unless the problem is one a reader would follow. */
  challenges: { title: Localized<string>; text: Localized<string> }[];
  gallery: { src?: string; alt?: Localized<string>; caption: Localized<string> }[];
};

export type ProjectLink = {
  label: string;
  href: string;
};

/** A project in one language, as the pages use it. */
export type Project = {
  slug: string;
  title: string;
  kind: string;
  icon: ProjectIcon;
  summary: string;
  intro: string;
  role: string;
  year: string;
  status: string;
  stack: string;
  placement: ProjectSource["placement"];
  modrinth?: string;
  links: ProjectLink[];
  cover?: string;
  coverAlt?: string;
  coverCaption?: string;
  testData: boolean;
  context: string[];
  built: string[];
  stackRows: { label: string; value: string }[];
  challenges: { title: string; text: string }[];
  gallery: { src?: string; alt?: string; caption: string }[];
};
