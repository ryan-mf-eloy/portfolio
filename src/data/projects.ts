export type Project = {
  /** Used in the URL hash (ryaneloy.dev/#koda). */
  id: string;
  name: string;
  /** Finishes a sentence that starts with the project name. */
  summary: string;
  stack: string[];
  logo: string;
  /**
   * Transparent pictures: the door's colour is their background. They start at
   * the left edge, and the next door covers what doesn't fit on the right.
   */
  image: {
    src: string;
    /** A wide version for phones. Its bottom fades into the text. */
    phoneSrc: string;
    alt: string;
  };
  /** Panel colour, taken from the project's own identity. */
  color: string;
  links: { label: string; href: string }[];
};

/**
 * The shelf, left to right. To add a project, add an entry here and drop its
 * logo and images in /public. The layout makes room for it. If the first one
 * changes, replace src/assets/share-art.jpg too: it is the link preview.
 */
export const projects: Project[] = [
  {
    id: "koda",
    name: "Koda",
    summary:
      "is an open source desktop app where every AI agent has a name, a face, a job, and a cost you can see.",
    stack: ["TypeScript", "Electron", "MIT", "Early preview"],
    logo: "/koda-icon.png",
    image: {
      src: "/previews/koda.webp",
      phoneSrc: "/previews/koda-phone.webp",
      alt: "Koda window with a team of AI agents, and the agents in front of it: furry characters with a crown, a beanie, glasses and headphones",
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
    logo: "/brisa-icon.png",
    image: {
      src: "/previews/brisa.webp",
      phoneSrc: "/previews/brisa-phone.webp",
      alt: "Brisa window with free disk space and a gauge of curling lines for CPU, memory and disk, and its menu bar panel in front",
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
    logo: "/noble-icon.png",
    image: {
      src: "/previews/noble.webp",
      phoneSrc: "/previews/noble-phone.webp",
      alt: "Three graded sports cards from the Noble app: Michael Jordan, Lamine Yamal and Max Verstappen",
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
    logo: "/sidegate-mark.svg",
    image: {
      src: "/previews/sidegate.webp",
      phoneSrc: "/previews/sidegate-phone.webp",
      alt: "Sidegate window with live Stripe webhooks and the body of one of them, and two phones with a mock server and the dashboard",
    },
    color: "#f2ede3",
    // The repository still has the old name.
    links: [{ label: "GitHub", href: "https://github.com/ryan-mf-eloy/sidedoor" }],
  },
];
