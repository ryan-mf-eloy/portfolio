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
      "is an open-source harness for multi-agent, multi-provider AI systems. Durable state, and every runtime action open to inspection.",
    stack: ["Python", "TypeScript", "Self-hosted", "Apache 2.0"],
    logo: "/koda-mark.svg",
    image: {
      src: "/previews/koda.webp",
      phoneSrc: "/previews/koda-phone.webp",
      alt: "Koda artwork: someone coding on a cliff above the clouds at sunset, next to a cabin and a few sheep",
    },
    color: "#f4bd72",
    links: [
      { label: "koda.ryaneloy.dev", href: "https://koda.ryaneloy.dev" },
      { label: "GitHub", href: "https://github.com/openkodaai/koda" },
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
    id: "sidedoor",
    name: "Sidedoor",
    summary:
      "inspects webhooks, mocks APIs, and tests realtime protocols from your own machine.",
    stack: ["JavaScript", "WebSocket", "Socket.IO", "GraphQL"],
    logo: "/sidedoor-mark.svg",
    image: {
      src: "/previews/sidedoor.webp",
      phoneSrc: "/previews/sidedoor-phone.webp",
      alt: "Sidedoor dashboard listing recent webhook and mock API requests with their status codes",
    },
    color: "#f2ede3",
    links: [{ label: "GitHub", href: "https://github.com/ryan-mf-eloy/sidedoor" }],
  },
];
