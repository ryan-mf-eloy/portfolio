import { Mail } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/brand-icons";
import { CopyEmail } from "@/components/copy-email";
import { GlyphImage } from "@/components/glyph-image";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/data/profile";

const LINKS = [
  { label: "GitHub", href: profile.links.github, icon: <GitHubIcon /> },
  { label: "LinkedIn", href: profile.links.linkedin, icon: <LinkedInIcon /> },
  { label: "WhatsApp", href: profile.links.whatsapp, icon: <WhatsAppIcon /> },
];

/** Reads as text next to the shelf and turns into an icon on phones. */
function ContactLabel({ icon, children }: { icon: ReactNode; children: string }) {
  return (
    <>
      <span className="contact-icon">{icon}</span>
      <span className="contact-text">{children}</span>
    </>
  );
}

export function Identity() {
  const { name, role, city, email, bio, cv } = profile;

  return (
    <header className="identity">
      <ThemeToggle />

      <div className="identity-portrait">
        <GlyphImage
          src="/ryan-eloy-cutout.webp"
          alt={`Portrait of ${name}`}
          sizes="(min-width: 1024px) 480px, 1px"
          rest="glyph"
          position={{ x: 0, y: 1 }}
          cell={{ width: 5, height: 8 }}
          trail={{ radius: 21, decay: 0.75 }}
          preload
        />
      </div>

      <div className="identity-name">
        <Image className="identity-photo" src="/ryan-eloy.jpg" alt="" width={72} height={72} />
        <div>
          <h1>{name}</h1>
          <p className="identity-role">
            {role}, {city}
          </p>
        </div>
      </div>

      <p className="identity-bio">
        {bio.lead} <span className="identity-detail">{bio.detail} </span>
        <span className="identity-stack">{bio.stack}</span>
      </p>

      <div className="contact">
        <div className="contact-row contact-email">
          <a href={`mailto:${email}`}>
            <ContactLabel icon={<Mail strokeWidth={2.2} />}>{email}</ContactLabel>
          </a>
          <CopyEmail email={email} />
        </div>
        <nav className="contact-row contact-profiles" aria-label="Profiles">
          {LINKS.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
              <ContactLabel icon={link.icon}>{link.label}</ContactLabel>
            </a>
          ))}
        </nav>
        <div className="contact-row contact-cv">
          <span className="contact-text">Download CV</span>
          {cv.map((file) => (
            <a
              key={file.lang}
              href={file.href}
              download
              hrefLang={file.lang}
              lang={file.lang}
              aria-label={file.title}
            >
              <ContactLabel icon={file.short}>{file.label}</ContactLabel>
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
