import type { ProjectSource } from "../types";

const shot = (name: string) => `/projects/beyond-talent-ats/${name}.jpg`;

export const project: ProjectSource = {
  slug: "beyond-talent-ats",
  title: "Beyond Talent ATS",
  kind: { en: "Applicant tracking system", nl: "Rekruteringssysteem" },
  icon: "users",
  summary: {
    en: "The system Beyond Talent’s recruiters work in every day: candidates, vacancies, clients and a shared agenda. I built it and still maintain it.",
    nl: "Het systeem waarin de recruiters van Beyond Talent elke dag werken: kandidaten, vacatures, klanten en een gedeelde agenda. Ik bouwde het en onderhoud het nog.",
  },
  intro: {
    en: "Beyond Talent is a Belgian recruitment agency where I work as a student developer. This is the system I built for them: the recruiters use it every day to follow up candidates, plan interviews and keep notes for the team.",
    nl: "Beyond Talent is een Belgisch rekruteringsbureau waar ik als student developer werk. Dit is het systeem dat ik voor hen bouwde: de recruiters gebruiken het elke dag om kandidaten op te volgen, gesprekken te plannen en notities bij te houden.",
  },
  role: { en: "Developer (student job)", nl: "Developer (studentenjob)" },
  year: "2025–26",
  status: { en: "In use", nl: "In gebruik" },
  stack: "Next.js · TypeScript · PostgreSQL · Prisma",
  placement: "featured",
  links: [],
  testData: true,
  cover: shot("dashboard"),
  coverCaption: { en: "The dashboard: what needs attention today and what is planned.", nl: "Het overzicht: wat vandaag aandacht vraagt en wat er gepland staat." },
  coverAlt: {
    en: "The dashboard: candidates waiting for review, interviews in the coming four weeks and counts of open vacancies, clients and candidates.",
    nl: "Het overzicht: kandidaten die op een beoordeling wachten, gesprekken in de komende vier weken en tellers voor vacatures, klanten en kandidaten.",
  },
  context: {
    en: [
      "A recruiter follows dozens of candidates at once, each for a different vacancy and often for different clients. The agency wanted one place where the whole team can see where every candidate stands and what comes next.",
    ],
    nl: [
      "Een recruiter volgt tientallen kandidaten tegelijk op, elk voor een andere vacature en vaak voor verschillende klanten. Het bureau wilde één plek waar het hele team ziet waar elke kandidaat staat en wat de volgende stap is.",
    ],
  },
  built: {
    en: [
      "Every vacancy has its own pipeline, from new to hired, and the agency can rename and reorder the stages itself. A candidate can be in several vacancies at once, each at their own stage.",
      "A candidate’s page shows everything in one place: upcoming interviews, the vacancies they are in, notes from colleagues and a timeline of every call, email and status change.",
      "There is a shared agenda for interviews and meetings, and a search (⌘K) that finds any candidate, vacancy or company from anywhere in the app.",
      "The agency’s public website, which I also built, gets its vacancies straight from the system, and applications sent through the site show up as new candidates.",
    ],
    nl: [
      "Elke vacature heeft een eigen pipeline, van nieuw tot aangeworven, en het bureau kan de fases zelf hernoemen en herschikken. Een kandidaat kan in meerdere vacatures tegelijk zitten, elk in een eigen fase.",
      "Op de pagina van een kandidaat staat alles samen: komende gesprekken, de vacatures waarvoor hij loopt, notities van collega’s en een tijdlijn van elk telefoontje, elke mail en elke statuswijziging.",
      "Er is een gedeelde agenda voor gesprekken en afspraken, en een zoekfunctie (⌘K) die vanuit elke pagina elke kandidaat, vacature of elk bedrijf vindt.",
      "De publieke website van het bureau, die ik ook bouwde, haalt zijn vacatures rechtstreeks uit het systeem, en sollicitaties via de site komen binnen als nieuwe kandidaat.",
    ],
  },
  challenges: [
    {
      title: { en: "Staying Fast With Long Lists", nl: "Snel blijven met lange lijsten" },
      text: {
        en: "The lists of candidates, vacancies and companies keep growing. Instead of loading everything at once, a list loads rows in batches of 20 as you scroll and only keeps the batches around what you see. Every row has the same height, so the scroll position never jumps, and going back to a list loads only the batch you left off at.",
        nl: "De lijsten met kandidaten, vacatures en bedrijven worden alsmaar langer. In plaats van alles in één keer te laden, laadt een lijst rijen per 20 terwijl je scrolt en houdt ze alleen de rijen rond wat je ziet bij. Elke rij is even hoog, dus de scrollpositie springt nooit, en als je terugkeert naar een lijst laadt alleen het stuk waar je was.",
      },
    },
    {
      title: { en: "Pages That Open Instantly", nl: "Pagina’s die meteen openen" },
      text: {
        en: "Lists and detail pages use SWR: what you have seen before appears straight from the cache and refreshes in the background, with a skeleton in the page’s own shape the first time. A candidate page only loads the tab you open, the agenda already loads the weeks before and after, and the server runs its database queries side by side instead of one after another.",
        nl: "Lijsten en detailpagina’s gebruiken SWR: wat je al eens zag, staat meteen op het scherm uit de cache en wordt op de achtergrond ververst, met de eerste keer een skelet in de vorm van de pagina. Een kandidaatpagina laadt alleen het tabblad dat je opent, de agenda laadt de weken ervoor en erna al vooraf, en de server voert zijn databasevragen naast elkaar uit in plaats van na elkaar.",
      },
    },
  ],
  gallery: [
    {
      src: shot("agenda"),
      alt: { en: "A week in the shared agenda, full of screenings, interviews, assessments and client meetings, each coloured by type.", nl: "Een week in de gedeelde agenda, vol screenings, interviews, assessments en klantafspraken, elk gekleurd per soort." },
      caption: { en: "The shared agenda, coloured by type of appointment.", nl: "De gedeelde agenda, gekleurd per soort afspraak." },
    },
    {
      src: shot("appointment"),
      alt: { en: "The dialog for editing an appointment, with a day planner on the left and the type, location, candidate and vacancy on the right.", nl: "Het venster om een afspraak te bewerken, met een dagplanning links en het soort gesprek, de locatie, de kandidaat en de vacature rechts." },
      caption: { en: "Planning an interview, with a check that the recruiter is free.", nl: "Een gesprek plannen, met een controle of de recruiter vrij is." },
    },
    {
      src: shot("candidate"),
      alt: { en: "A candidate profile with upcoming interviews, three linked vacancies at different stages and six internal notes from the team.", nl: "Een kandidaatprofiel met komende gesprekken, drie gekoppelde vacatures in verschillende fases en zes interne notities van het team." },
      caption: { en: "One candidate in three vacancies, with the team’s notes.", nl: "Eén kandidaat in drie vacatures, met de notities van het team." },
    },
    {
      src: shot("activity"),
      alt: { en: "A candidate’s timeline of notes, calls, emails and status changes, filtered by type, next to a contact summary.", nl: "De tijdlijn van een kandidaat met notities, telefoons, mails en statuswijzigingen, filterbaar per soort, naast een contactoverzicht." },
      caption: { en: "Every call, email, note and status change on one timeline.", nl: "Elk telefoontje, elke mail, notitie en statuswijziging op één tijdlijn." },
    },
    {
      src: shot("vacancy"),
      alt: { en: "The candidates of one vacancy, each with their stage, next step, source and the date they were linked.", nl: "De kandidaten van één vacature, elk met hun fase, volgende stap, bron en de datum waarop ze gekoppeld werden." },
      caption: { en: "One vacancy: where every candidate stands and what comes next.", nl: "Eén vacature: waar elke kandidaat staat en wat er volgt." },
    },
    {
      src: shot("search"),
      alt: { en: "The ⌘K search window over the dashboard, showing a matching candidate.", nl: "Het ⌘K-zoekvenster boven het overzicht, met een gevonden kandidaat." },
      caption: { en: "⌘K finds any candidate, vacancy or company.", nl: "⌘K vindt elke kandidaat, vacature of elk bedrijf." },
    },
    {
      src: shot("company"),
      alt: { en: "A client company with its profile, four contact people, documents and internal notes.", nl: "Een klantbedrijf met zijn profiel, vier contactpersonen, documenten en interne notities." },
      caption: { en: "A client with its contacts, documents and notes.", nl: "Een klant met zijn contactpersonen, documenten en notities." },
    },
    {
      src: shot("talent-pool"),
      alt: { en: "A talent pool of IT candidates with their profile, status, location and when they were last active.", nl: "Een werfreserve met IT-kandidaten, hun profiel, status, locatie en wanneer ze laatst actief waren." },
      caption: { en: "A talent pool of candidates for the next vacancy that fits.", nl: "Een werfreserve met kandidaten voor de volgende vacature die past." },
    },
  ],
};
