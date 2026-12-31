import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Mona_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { profile } from "@/data/profile";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const monaSans = Mona_Sans({
  variable: "--font-mona-sans",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

// Only used to draw the glyph images.
const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
  preload: false,
});

const SITE_NAME = "Ryan Eloy";
const SITE_TITLE = `Ryan Eloy — ${profile.role}`;
const SITE_DESCRIPTION =
  `${profile.role} in São Paulo building production systems across product, frontend, backend, infrastructure, payments, and AI.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: "%s | Ryan Eloy" },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Ryan Eloy", url: "https://github.com/ryan-mf-eloy" }],
  creator: "Ryan Eloy",
  publisher: "Ryan Eloy",
  keywords: [
    "Ryan Eloy",
    "senior software engineer",
    "full stack developer",
    "javascript",
    "typescript",
    "react",
    "next.js",
    "node.js",
    "koda",
    "brisa",
    "noble",
    "sidegate",
    "nocthly",
    "brazilian developer",
    "são paulo",
  ],
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: { canonical: SITE_URL },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    firstName: "Ryan",
    lastName: "Eloy",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f2f0" },
    { media: "(prefers-color-scheme: dark)", color: "#161616" },
  ],
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ryan Eloy",
  url: SITE_URL,
  image: `${SITE_URL}/ryan-eloy.jpg`,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  nationality: "Brazilian",
  sameAs: [
    "https://github.com/ryan-mf-eloy",
    "https://linkedin.com/in/ryan-eloy-5906b91a5",
  ],
  knowsAbout: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Tailwind CSS",
  ],
};

const themeBootstrapScript = `
(() => {
  try {
    const theme = window.localStorage.getItem("ryan-theme");
    if (theme === "light" || theme === "dark") {
      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;
    }
  } catch (_) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${monaSans.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: themeBootstrapScript }}
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
