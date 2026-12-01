import type { ProjectSource } from "../types";

export const project: ProjectSource = {
  slug: "astrum",
  placement: "strand",
  title: "Astrum",
  kind: { en: "Game engine", nl: "Game-engine" },
  icon: "planet",
  summary: {
    en: "A game engine I’m building from scratch. It generates a whole universe: planets, gas giants, comets.",
    nl: "Een game-engine die ik van nul bouw. Ze genereert een heel universum: planeten, gasreuzen, kometen.",
  },
  intro: {
    en: "Astrum is a game engine I’m building from scratch in Rust, without Unity or Unreal. It generates a whole universe: galaxies, planets with continents and oceans, gas giants with rings, and comets. You can fly from space all the way down to a planet’s surface. It isn’t a game yet.",
    nl: "Astrum is een game-engine die ik van nul bouw in Rust, zonder Unity of Unreal. Ze genereert een heel universum: sterrenstelsels, planeten met continenten en oceanen, gasreuzen met ringen, en kometen. Je kan vanuit de ruimte tot op het oppervlak van een planeet vliegen. Een game is het nog niet.",
  },
  role: { en: "Personal project", nl: "Eigen project" },
  year: "2026",
  status: { en: "In development", nl: "In ontwikkeling" },
  stack: "Rust · Vulkan",
  links: [],
  cover: "/projects/astrum/cover.jpg",
  coverCaption: { en: "A generated coastline under a ringed gas giant.", nl: "Een gegenereerde kustlijn onder een gasreus met ringen." },
  coverAlt: {
    en: "Orange coastal terrain and a turquoise sea under a huge ringed gas giant, with clouds drifting across the sky.",
    nl: "Oranje kustlandschap en een turquoise zee onder een enorme gasreus met ringen, met wolken aan de hemel.",
  },
  context: {
    en: [
      "A universe that size can’t be made by hand, so everything in Astrum is generated. Each planet comes from a seed, a single number, and the same seed always gives the same planet.",
    ],
    nl: [
      "Een universum van die grootte kan je niet met de hand maken, dus alles in Astrum wordt gegenereerd. Elke planeet komt uit een seed, één getal, en dezelfde seed geeft altijd dezelfde planeet.",
    ],
  },
  built: {
    en: [
      "Everything is my own code, from the renderer on Vulkan to the terrain, oceans, clouds and atmosphere. The closer you fly to a planet, the more detail the terrain gets.",
      "Astrum Studio is the editor that comes with the engine. I use it to explore the planets, tweak how the terrain is generated and keep an eye on performance.",
    ],
    nl: [
      "Alles is eigen code, van de renderer op Vulkan tot het terrein, de oceanen, de wolken en de atmosfeer. Hoe dichter je bij een planeet vliegt, hoe meer detail het terrein krijgt.",
      "Astrum Studio is de editor die bij de engine hoort. Daarmee verken ik de planeten, stel ik de terreingeneratie bij en hou ik de prestaties in het oog.",
    ],
  },
  challenges: [],
  gallery: [
    {
      src: "/projects/astrum/planet-from-orbit.jpg",
      alt: {
        en: "An ocean planet seen from orbit, with pink and orange continents, carved mountain ranges and a soft blue atmosphere, above the banded top of a ringed gas giant.",
        nl: "Een oceaanplaneet vanuit de ruimte, met roze en oranje continenten, bergketens en een zachtblauwe atmosfeer, boven de gestreepte bovenkant van een gasreus met ringen.",
      },
      caption: {
        en: "A generated planet in orbit above its ringed gas giant.",
        nl: "Een gegenereerde planeet in een baan boven haar gasreus met ringen.",
      },
    },
    {
      src: "/projects/astrum/mesa.jpg",
      alt: {
        en: "A long desert mesa with red and cream rock layers, its cliff face eroded into gullies, with the ringed gas giant rising behind it.",
        nl: "Een lange tafelberg in de woestijn met rode en crèmekleurige rotslagen en uitgesleten kloven, met de gasreus met ringen erachter.",
      },
      caption: {
        en: "Layered cliffs in a desert, with the gas giant rising behind them.",
        nl: "Gelaagde kliffen in een woestijn, met de gasreus die erachter opkomt.",
      },
    },
    {
      src: "/projects/astrum/studio-editor.jpg",
      alt: {
        en: "The Astrum Studio editor: a list of celestial bodies on the left, a viewport over a snowy mountain range in the middle, and camera and terrain statistics on the right.",
        nl: "De editor Astrum Studio: links een lijst hemellichamen, in het midden een zicht op een besneeuwde bergketen, rechts camera- en terreingegevens.",
      },
      caption: {
        en: "Astrum Studio, the engine’s editor, 10 km above a mountain range.",
        nl: "Astrum Studio, de editor van de engine, 10 km boven een bergketen.",
      },
    },
  ],
};
