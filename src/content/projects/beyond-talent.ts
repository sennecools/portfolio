import type { ProjectSource } from "../types";

export const project: ProjectSource = {
  slug: "beyond-talent",
  title: "Beyond Talent website",
  kind: "Website",
  icon: "window",
  summary: {
    en: "The public website of Beyond Talent, a Belgian recruitment agency, where candidates find vacancies and apply.",
    nl: "De publieke website van Beyond Talent, een Belgisch rekruteringsbureau, waar kandidaten vacatures vinden en solliciteren.",
  },
  intro: {
    en: "The website of Beyond Talent, a Belgian recruitment agency, in Dutch and English. Companies read what the agency can do for them; candidates browse open vacancies and apply.",
    nl: "De website van Beyond Talent, een Belgisch rekruteringsbureau, in het Nederlands en het Engels. Bedrijven lezen wat het bureau voor hen kan doen; kandidaten bekijken openstaande vacatures en solliciteren.",
  },
  role: { en: "Freelance full-stack developer", nl: "Freelance full-stack developer" },
  year: "2025–26",
  status: { en: "Live", nl: "Online" },
  stack: "Next.js · TypeScript · Tailwind CSS",
  placement: "index",
  links: [{ kind: "site", href: "https://www.beyond-talent.be" }],
  cover: "/projects/beyond-talent/cover.png",
  coverAlt: {
    en: "Home page of the Beyond Talent website: the headline Unlock What’s Beyond with buttons for companies and candidates.",
    nl: "Startpagina van de Beyond Talent-website: de titel Unlock What’s Beyond met knoppen voor bedrijven en kandidaten.",
  },
  context: {
    en: ["The agency’s recruiters manage their vacancies in the applicant tracking system I built for them, so the website had to show those vacancies without anyone copying them over by hand."],
    nl: ["De recruiters van het bureau beheren hun vacatures in het rekruteringssysteem dat ik voor hen bouwde, dus de website moest die vacatures tonen zonder dat iemand ze met de hand overneemt."],
  },
  built: {
    en: [
      "Separate pages for companies and for candidates, a contact form and a vacancy overview with search, all in Dutch and English.",
      "The vacancies come straight from the applicant tracking system: one published there shows up on the site a few minutes later, and an application sent through the site lands there as a candidate.",
    ],
    nl: [
      "Aparte pagina’s voor bedrijven en voor kandidaten, een contactformulier en een vacatureoverzicht met zoekfunctie, alles in het Nederlands en het Engels.",
      "De vacatures komen rechtstreeks uit het rekruteringssysteem: wat daar gepubliceerd wordt, staat enkele minuten later op de site, en een sollicitatie via de site komt daar binnen als kandidaat.",
    ],
  },
  challenges: [],
  gallery: [],
};
