export type Project = {
  /** Used in the URL hash (ryaneloy.dev/#koda). */
  id: string;
  name: string;
  /** Finishes a sentence that starts with the project name. */
  summary: string;
  stack: string[];
  logo: string;
  image: {
    src: string;
    alt: string;
    /** Which part survives when the panel crops the image. */
    position: { x: number; y: number };
    /** A wider version for phones, where the image is a low strip. */
    phoneSrc?: string;
  };
  /** Panel colour, taken from the project's own identity. */
  color: string;
  links: { label: string; href: string }[];
};

/**
 * The shelf, left to right. To add a project, add an entry here and drop its
 * logo and image in /public. The layout makes room for it. The first one also
 * appears in the link preview, so its image has to be a JPG or PNG.
 */
export const projects: Project[] = [
  {
    id: "koda",
    name: "Koda",
    summary:
      "is an open-source harness for multi-agent, multi-provider AI systems. Durable state, and every runtime action open to inspection.",
    stack: ["TypeScript", "Self-hosted", "Apache 2.0"],
    logo: "/koda-mark.svg",
    image: {
      src: "/previews/koda.jpg",
      alt: "Koda artwork: someone coding on a cliff above the clouds at sunset, next to a cabin and a few sheep",
      position: { x: 0.52, y: 0.5 },
    },
    color: "#f4bd72",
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
      phoneSrc: "/previews/brisa-wide.webp",
      alt: "Brisa overview screen: free disk space and a gauge of curling lines for CPU, memory and disk",
      position: { x: 1, y: 0.2 },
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
      alt: "Three graded sports cards from the Noble app: Michael Jordan, Lamine Yamal and Max Verstappen",
      position: { x: 0.64, y: 0.5 },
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
      alt: "Sidedoor dashboard listing recent webhook and mock API requests with their status codes",
      position: { x: 0, y: 0 },
    },
    color: "#f2ede3",
    links: [{ label: "GitHub", href: "https://github.com/ryan-mf-eloy/sidedoor" }],
  },
];
