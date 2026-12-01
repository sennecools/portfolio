import type { ProjectSource } from "../types";

export const project: ProjectSource = {
  slug: "packctl",
  title: "packctl",
  kind: { en: "Command-line tool", nl: "CLI-tool" },
  icon: "terminal",
  summary: {
    en: "Updates a Minecraft modpack server without touching the owner’s own mods or world, and can undo any update.",
    nl: "Werkt een Minecraft-modpackserver bij zonder eigen mods of de wereld te wissen, en kan elke update terugdraaien.",
  },
  intro: {
    en: "packctl updates the modpack on a Minecraft server. It replaces only the files that belong to the pack, leaves everything the owner added alone, and can roll an update back.",
    nl: "packctl werkt de modpack op een Minecraft-server bij. Het vervangt alleen de bestanden die bij de pack horen, laat alles wat de eigenaar zelf toevoegde met rust, en kan een update terugdraaien.",
  },
  role: { en: "Author and maintainer", nl: "Auteur en onderhouder" },
  year: "2026",
  status: { en: "First release", nl: "Eerste release" },
  stack: "Rust",
  placement: "index",
  links: [
    { kind: "source", href: "https://github.com/sennecools/packctl" },
    { kind: "releases", href: "https://github.com/sennecools/packctl/releases" },
  ],
  context: {
    en: [
      "A modpack is a large bundle of mods and settings. Server owners add their own mods and tweaks on top, and installing a new version of the pack over that usually wipes them. I run modded servers myself, which is where the tool came from.",
    ],
    nl: [
      "Een modpack is een grote bundel mods en instellingen. Servereigenaars voegen er hun eigen mods en aanpassingen aan toe, en een nieuwe versie van de pack erover installeren wist die meestal. Ik draai zelf modded servers, en daar komt de tool vandaan.",
    ],
  },
  built: {
    en: [
      "Before it touches anything, packctl works out exactly which files an update will change. It backs those files up, installs the new version, and puts the owner’s own files back on top.",
      "It downloads packs from CurseForge and Modrinth, and can stop and restart the server around an update.",
    ],
    nl: [
      "Voor het iets aanraakt, berekent packctl precies welke bestanden een update zal wijzigen. Het maakt daar een back-up van, installeert de nieuwe versie en zet de eigen bestanden van de eigenaar er weer bovenop.",
      "Het downloadt packs van CurseForge en Modrinth, en kan de server rond een update stoppen en herstarten.",
    ],
  },
  challenges: [
    {
      title: { en: "Servers Set Up by Hand", nl: "Servers die met de hand werden opgezet" },
      text: {
        en: "A server installed by hand or through a hosting panel keeps no record of which files came from the pack. An update could not tell an old pack mod from one the owner added, so old mods stayed behind. packctl adopt compares the server with the pack version it runs and records which files are the owner’s, so the next update knows what to replace.",
        nl: "Een server die met de hand of via een hostingpaneel werd geïnstalleerd, houdt niet bij welke bestanden uit de pack komen. Een update kon een oude packmod dus niet onderscheiden van een mod die de eigenaar zelf toevoegde, en oude mods bleven staan. packctl adopt vergelijkt de server met de packversie die erop draait en noteert welke bestanden van de eigenaar zijn, zodat de volgende update weet wat te vervangen.",
      },
    },
  ],
  gallery: [],
};
