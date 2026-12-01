import type { ProjectSource } from "../types";

export const project: ProjectSource = {
  slug: "taskboard",
  placement: "index",
  title: "ToriBoard",
  kind: { en: "Web app", nl: "Webapp" },
  icon: "kanban",
  summary: {
    en: "A task board for teams where everyone sees changes, cursors and who’s online, live. Works offline too.",
    nl: "Een takenbord voor teams waarop iedereen live wijzigingen, cursors en wie online is ziet. Werkt ook offline.",
  },
  intro: {
    en: "ToriBoard is a task board for teams: columns of tasks you drag from stage to stage. Everyone on a board sees changes, cursors and who is online as it happens, and you can keep working offline.",
    nl: "ToriBoard is een takenbord voor teams: kolommen met taken die je van fase naar fase sleept. Iedereen op een bord ziet wijzigingen, cursors en wie er online is terwijl het gebeurt, en je kan offline verder werken.",
  },
  role: { en: "Team project, rebuilt solo", nl: "Teamproject, daarna zelf herbouwd" },
  year: "2025–26",
  status: { en: "Live", nl: "Online" },
  stack: "React · TypeScript · SpacetimeDB",
  links: [
    { kind: "demo", href: "https://toriboard.sennerd.com/demo" },
    { kind: "site", href: "https://toriboard.sennerd.com/" },
  ],
  cover: "/projects/taskboard/board.jpg",
  coverCaption: { en: "A shared board with a teammate’s live cursor.", nl: "Een gedeeld bord met de live cursor van een teamgenoot." },
  coverAlt: {
    en: "A ToriBoard board in dark mode, with a second participant’s live cursor and presence avatar.",
    nl: "Een ToriBoard-bord in donkere modus, met de live cursor en avatar van een tweede deelnemer.",
  },
  context: {
    en: [
      "ToriBoard started as a school project for two people: my teammate built the login, home page and settings, and I built the board. Afterwards I rebuilt the whole app on my own, on SpacetimeDB, a database that sends every change straight to everyone looking at it.",
    ],
    nl: [
      "ToriBoard begon als schoolproject met twee: mijn teamgenoot bouwde de login, de startpagina en de instellingen, en ik het bord. Daarna bouwde ik de hele app alleen opnieuw op SpacetimeDB, een database die elke wijziging meteen doorstuurt naar iedereen die meekijkt.",
    ],
  },
  built: {
    en: [
      "Every change, cursor and avatar goes through SpacetimeDB, which passes it straight on to everyone on the board. Without a connection you keep working, and your changes sync as soon as you are back online.",
      "Each board has four roles, from owner to viewer, and the server decides what each person may do. Tasks have checklists, comments, labels and due dates, and also show up in a week or month calendar.",
    ],
    nl: [
      "Elke wijziging, cursor en avatar gaat via SpacetimeDB, dat ze meteen doorgeeft aan iedereen op het bord. Zonder verbinding werk je gewoon verder, en je wijzigingen worden gesynchroniseerd zodra je terug online bent.",
      "Elk bord heeft vier rollen, van eigenaar tot kijker, en de server beslist wat iemand mag doen. Taken hebben checklists, reacties, labels en deadlines, en staan ook in een week- of maandkalender.",
    ],
  },
  challenges: [
    {
      title: { en: "Moving Cards at the Same Time", nl: "Tegelijk kaartjes verslepen" },
      text: {
        en: "When two people move cards at once, both must end up seeing the same order. A move only goes through if the cards around its new spot haven’t changed in the meantime, so the board never gets out of step.",
        nl: "Als twee mensen tegelijk kaartjes verslepen, moeten ze allebei dezelfde volgorde te zien krijgen. Een verplaatsing gaat pas door als de kaartjes rond de nieuwe plek intussen niet veranderd zijn, zodat het bord nooit uit de pas loopt.",
      },
    },
  ],
  gallery: [
    {
      src: "/projects/taskboard/login-dark.jpg",
      alt: {
        en: "ToriBoard landing page in dark mode with the heading Plan together, live, a preview board and a Try the live demo button.",
        nl: "Landingspagina van ToriBoard in donkere modus met de titel Plan together, live, een voorbeeldbord en een knop om de demo te proberen.",
      },
      caption: {
        en: "The landing page. Anyone can try a shared demo board without an account.",
        nl: "De landingspagina. Iedereen kan zonder account een gedeeld demobord uitproberen.",
      },
    },
    {
      src: "/projects/taskboard/calendar.jpg",
      alt: {
        en: "Month calendar view of November 2026 with tasks placed on their due dates.",
        nl: "Maandkalender van november 2026 met de taken op hun deadline.",
      },
      caption: {
        en: "The calendar shows every task on its due date.",
        nl: "De kalender toont elke taak op haar deadline.",
      },
    },
    {
      src: "/projects/taskboard/task-modal.jpg",
      alt: {
        en: "Task dialog with a description, a checklist, comments, assignee, priority, due date, tags and a colour picker.",
        nl: "Taakvenster met een beschrijving, een checklist, reacties, de toegewezen persoon, prioriteit, deadline, labels en een kleurkiezer.",
      },
      caption: {
        en: "An open task with its checklist and comments.",
        nl: "Een geopende taak met checklist en reacties.",
      },
    },
  ],
};
