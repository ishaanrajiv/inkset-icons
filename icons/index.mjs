import { families as original } from "../studies/family.mjs";
import { additions, artwork } from "../studies/essentials.mjs";
import { Library, Reader } from "./reading.mjs";
import { Files, Productivity } from "./productivity.mjs";
import { Playback } from "./playback.mjs";
import { Status, Workspace } from "./workspace.mjs";
import { Devices, Network } from "./devices.mjs";
import { Infrastructure, Development } from "./infrastructure.mjs";
import { Security, Home, Rooms, Energy } from "./home.mjs";
import { Messaging, Community, Reactions } from "./communication.mjs";
import { Typesetting, Layout, Illustration } from "./editing.mjs";
import { Photography, Studio } from "./studio.mjs";
import { Charts, Data } from "./data.mjs";
import { Access, Gestures } from "./interaction.mjs";
import { Browser, Movement } from "./navigation.mjs";
import { Discovery, Learning } from "./content.mjs";
import { Maps, Places, Transport } from "./travel.mjs";
import { Outdoors, Weather } from "./environment.mjs";
import { Activity, Sport, Wellbeing } from "./activity.mjs";
import { Commerce, Finance } from "./commerce.mjs";
import { Food } from "./food.mjs";
import { Computing } from "./computing.mjs";
import { Science, Tools } from "./tools.mjs";
import { compact } from "./compact.mjs";
import { aliases } from "./aliases.mjs";

// A phase owns its additions only. No change to historical study outputs.
export const phases = [
  { name: "Calibration", groups: original },
  { name: "Essentials", groups: additions },
  { name: "Reading and playback", groups: { Library, Reader, Playback, Workspace, Status, Files, Productivity } },
  { name: "Devices and home", groups: { Devices, Network, Infrastructure, Development, Security, Home, Rooms, Energy } },
  { name: "Communication and creation", groups: {
    Messaging, Community, Reactions, Typesetting, Layout, Illustration, Photography, Studio, Charts, Data,
  } },
  { name: "Specialist tools and places", groups: {
    Access, Gestures, Browser, Movement, Discovery, Learning,
    Maps, Places, Transport,
    Outdoors, Weather,
    Activity, Sport, Wellbeing,
    Commerce, Finance, Food,
    Computing, Science, Tools,
  } },
];
export const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const entries = phases.flatMap(({ groups }, phase) =>
  Object.entries(groups).flatMap(([family, drawings]) =>
    Object.entries(drawings).map(([name, svg]) => ({
      id: slug(name), name, family: family === "Reading" && phase === 1 ? "Formatting" : family,
      phase, svg, keywords: aliases[name] ?? "", small: compact[name],
      saved: name === "Bookmark" ? artwork.Saved : undefined,
    }))));
export const byId = new Map(entries.map(entry => [entry.id, entry]));
export const svgFile = body => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">${body}</svg>`;
