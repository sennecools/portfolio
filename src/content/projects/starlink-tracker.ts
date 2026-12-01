import type { ProjectSource } from "../types";

export const project: ProjectSource = {
  slug: "starlink-tracker",
  placement: "index",
  title: "Starlink Tracker",
  kind: { en: "Web app", nl: "Webapp" },
  icon: "globe",
  summary: {
    en: "A 3D globe in the browser that shows every Starlink satellite where it is right now, more than 11,000 of them.",
    nl: "Een 3D-wereldbol in de browser die elke Starlink-satelliet toont waar hij nu is, meer dan 11.000 stuks.",
  },
  intro: {
    en: "Starlink Tracker draws the whole Starlink constellation on a 3D globe and moves every satellite in real time. You can spin the Earth, click a satellite to follow it and fly in close enough to see a 3D model of it.",
    nl: "Starlink Tracker tekent de volledige Starlink-constellatie op een 3D-wereldbol en beweegt elke satelliet in realtime. Je kan de aarde draaien, op een satelliet klikken om hem te volgen en zo dicht invliegen dat je er een 3D-model van ziet.",
  },
  role: { en: "Personal project, open source", nl: "Eigen project, open source" },
  year: "2026",
  status: { en: "Live", nl: "Online" },
  stack: "TypeScript · CesiumJS · Web Workers",
  links: [
    { kind: "site", href: "https://starlink.sennerd.com" },
    { kind: "source", href: "https://github.com/sennecools/starlink-tracker" },
  ],
  cover: "/projects/starlink-tracker/cover.jpg",
  coverAlt: {
    en: "The Earth seen from space, wrapped in thousands of white dots and thin lines for the Starlink satellites and the links between them, with a count of 11,206 satellites in orbit.",
    nl: "De aarde vanuit de ruimte, omringd door duizenden witte puntjes en dunne lijnen voor de Starlink-satellieten en de verbindingen ertussen, met de teller 11.206 satellieten in een baan.",
  },
  context: {
    en: ["CelesTrak publishes the orbit of every Starlink satellite as a few lines of numbers. From those you can work out where a satellite is at any moment, but doing that for more than 11,000 satellites, many times a second, would make the page stutter."],
    nl: ["CelesTrak publiceert de baan van elke Starlink-satelliet als een paar lijnen getallen. Daaruit kan je berekenen waar een satelliet op elk moment is, maar dat voor meer dan 11.000 satellieten, vele keren per seconde, zou de pagina doen haperen."],
  },
  built: {
    en: [
      "A background worker calculates every position with SGP4, the standard model for this, and hands the results to the graphics card, which draws all the satellites in one go. The page stays smooth while the worker does the maths.",
      "Click a satellite to see its orbit, the orbital shell it belongs to and the patch of ground it can cover. Up close, 3D models of the three satellite generations appear. SpaceX does not publish the laser links between satellites, so the page estimates them and says so.",
    ],
    nl: [
      "Een worker op de achtergrond berekent elke positie met SGP4, het standaardmodel hiervoor, en geeft de resultaten door aan de grafische kaart, die alle satellieten in één keer tekent. De pagina blijft vlot terwijl de worker rekent.",
      "Klik op een satelliet en je ziet zijn baan, de baanschil waartoe hij behoort en het stuk aarde dat hij kan bedienen. Van dichtbij verschijnen 3D-modellen van de drie generaties satellieten. SpaceX publiceert de laserverbindingen tussen satellieten niet, dus de pagina schat ze in en zegt dat ook.",
    ],
  },
  challenges: [],
  gallery: [],
};
