import type { StaticImageData } from "next/image";
import brisa from "@/assets/projects/brisa.webp";
import brisaLogo from "@/assets/projects/brisa-logo.png";
import brisaPhone from "@/assets/projects/brisa-phone.webp";
import koda from "@/assets/projects/koda.webp";
import kodaLogo from "@/assets/projects/koda-logo.png";
import kodaPhone from "@/assets/projects/koda-phone.webp";
import noble from "@/assets/projects/noble.webp";
import nobleLogo from "@/assets/projects/noble-logo.png";
import noblePhone from "@/assets/projects/noble-phone.webp";
import nocthlyFilm from "@/assets/projects/nocthly-film.webp";
import nocthlyLogo from "@/assets/projects/nocthly-logo.svg";
import sidegate from "@/assets/projects/sidegate.webp";
import sidegateLogo from "@/assets/projects/sidegate-logo.svg";
import sidegatePhone from "@/assets/projects/sidegate-phone.webp";

export type ProjectImage = {
  src: StaticImageData;
  /** A wide version for phones. Its bottom fades into the text. */
  phoneSrc: StaticImageData;
  alt: string;
};

export type ProjectFilm = {
  /** A silent MP4 in public/previews. */
  src: string;
  /** Shows until the film plays. Same proportions as the film. */
  poster: StaticImageData;
  alt: string;
};

export type Project = {
  /** Used in the URL hash (ryaneloy.dev/#koda). */
  id: string;
  name: string;
  /** Finishes a sentence that starts with the project name. */
  summary: string;
  stack: string[];
  logo: StaticImageData;
  /**
   * Transparent pictures: the door's colour is their background. They start at
   * the left edge, and the next door covers what doesn't fit on the right.
   * A film hangs from the top of the door instead.
   */
  media: { image: ProjectImage } | { film: ProjectFilm };
  /** Panel colour, taken from the project's own identity. */
  color: string;
  links: { label: string; href: string }[];
};

/**
 * The shelf, left to right. To add a project, add an entry here and drop its
 * logo and images in src/assets/projects. The layout makes room for it. They are
 * imported so that a new version gets a new address and no cache keeps the old.
 * If the first project changes, replace src/assets/share-art.jpg too: it is the
 * link preview.
 */
export const projects: Project[] = [
  {
    id: "koda",
    name: "Koda",
    summary:
      "is an open source desktop app where every AI agent has a name, a face, a job, and a cost you can see.",
    stack: ["TypeScript", "Electron", "MIT", "Early preview"],
    logo: kodaLogo,
    media: {
      image: {
        src: koda,
        phoneSrc: kodaPhone,
        alt: "Koda window with a team of AI agents, and the agents in front of it: furry characters with a crown, a beanie, glasses and headphones",
      },
    },
    color: "#a99cf5",
    links: [
      { label: "koda.ryaneloy.dev", href: "https://koda.ryaneloy.dev" },
      { label: "GitHub", href: "https://github.com/ryan-mf-eloy/koda" },
    ],
  },
  {
    id: "brisa",
    name: "Brisa",
    summary:
      "is a native macOS app that shows how your Mac is doing, finds what takes up space, and helps you clean up calmly.",
    stack: ["Swift 6", "SwiftUI", "AppKit", "MIT"],
    logo: brisaLogo,
    media: {
      image: {
        src: brisa,
        phoneSrc: brisaPhone,
        alt: "Brisa window with free disk space and a gauge of curling lines for CPU, memory and disk, and its menu bar panel in front",
      },
    },
    color: "#fa6195",
    links: [{ label: "GitHub", href: "https://github.com/ryan-mf-eloy/Brisa" }],
  },
  {
    id: "noble",
    name: "Noble",
    summary:
      "is an offline iOS app that scans sports cards, turns them into 3D, and posts them.",
    stack: ["Swift", "SwiftUI", "Works offline"],
    logo: nobleLogo,
    media: {
      image: {
        src: noble,
        phoneSrc: noblePhone,
        alt: "Three graded sports cards from the Noble app: Michael Jordan, Lamine Yamal and Max Verstappen",
      },
    },
    color: "#74ea6c",
    links: [{ label: "GitHub", href: "https://github.com/ryan-mf-eloy/Noble" }],
  },
  {
    id: "sidegate",
    name: "Sidegate",
    summary:
      "captures and replays webhooks, imitates APIs, and lets your AI agent test integrations, all on your own computer.",
    stack: ["Node.js", "SQLite", "MCP", "MIT"],
    logo: sidegateLogo,
    media: {
      image: {
        src: sidegate,
        phoneSrc: sidegatePhone,
        alt: "Sidegate window with live Stripe webhooks and the body of one of them, and two phones with a mock server and the dashboard",
      },
    },
    color: "#f2ede3",
    links: [{ label: "GitHub", href: "https://github.com/ryan-mf-eloy/sidegate" }],
  },
  {
    id: "nocthly",
    name: "Nocthly",
    summary:
      "is an AI copilot that lives in your Mac’s notch. It knows your notes, follows your meetings, and asks before it acts.",
    stack: ["Swift 6", "macOS 26", "MIT", "Early version"],
    logo: nocthlyLogo,
    media: {
      film: {
        src: "/previews/nocthly.mp4",
        poster: nocthlyFilm,
        alt: "Short film of Nocthly: the notch opens its eyes, becomes a panel, answers questions, follows a meeting and shows the day",
      },
    },
    color: "#ffc145",
    links: [{ label: "GitHub", href: "https://github.com/ryan-mf-eloy/nocthly" }],
  },
];
