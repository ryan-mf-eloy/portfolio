"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type TouchEvent,
} from "react";
import { GitHubIcon } from "@/components/brand-icons";
import { Film } from "@/components/film";
import { GlyphImage } from "@/components/glyph-image";
import { profile } from "@/data/profile";
import { projects, type Project } from "@/data/projects";
import type { Repo } from "@/lib/github";

const MORE_ID = "more";
const PANEL_IDS = [...projects.map((project) => project.id), MORE_ID];
const WHEEL_STEP = 30;
const WHEEL_PAUSE_MS = 140;
const WHEEL_STEP_MS = 450;
const SWIPE_PX = 48;

const monthYear = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** Track sizes of the shelf: one open door, and maybe one ajar. */
function doorSizes(active: number, ajar: number | null): string {
  return PANEL_IDS.map((_, index) => {
    if (index === active) {
      const lent = ajar === null || ajar === active ? "" : " - var(--ajar)";
      return `calc(var(--spine) + var(--open)${lent})`;
    }
    return index === ajar ? "calc(var(--spine) + var(--ajar))" : "calc(var(--spine) + 0px)";
  }).join(" ");
}

function OutLink({ label, href }: { label: string; href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {label}
      <ArrowUpRight aria-hidden size={18} strokeWidth={2.2} />
    </a>
  );
}

function Panel({
  id,
  name,
  mark,
  open,
  onOpen,
  onHover,
  color,
  children,
}: {
  id: string;
  name: string;
  mark: ReactNode;
  open: boolean;
  onOpen: () => void;
  onHover: (inside: boolean) => void;
  color?: string;
  children: ReactNode;
}) {
  return (
    <section
      className="panel"
      data-id={id}
      data-open={open}
      style={color ? ({ "--panel": color } as CSSProperties) : undefined}
      // Covers the spine button and the crack that opens beside it.
      onClick={open ? undefined : onOpen}
      onPointerEnter={(event) => event.pointerType === "mouse" && onHover(true)}
      onPointerLeave={() => onHover(false)}
    >
      <h2 className="spine-heading">
        <button
          type="button"
          className="spine"
          id={`spine-${id}`}
          aria-expanded={open}
          aria-controls={`panel-${id}`}
        >
          <span className="spine-mark">{mark}</span>
          <span className="spine-name">{name}</span>
        </button>
      </h2>
      <div
        className="panel-body"
        id={`panel-${id}`}
        role="region"
        aria-labelledby={`spine-${id}`}
        inert={!open}
      >
        <div className="panel-inner">{children}</div>
      </div>
    </section>
  );
}

function ProjectPanel({ project, open, first }: { project: Project; open: boolean; first: boolean }) {
  return (
    <>
      {"film" in project.media ? (
        <Film film={project.media.film} href={project.links[0].href} active={open} />
      ) : (
        <a
          className="panel-image"
          href={project.links[0].href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
        >
          <GlyphImage
            src={project.media.image.src}
            phoneSrc={project.media.image.phoneSrc}
            alt={project.media.image.alt}
            sizes="(min-width: 640px) 1100px, 780px"
            rest="image"
            active={open}
            preload={first}
          />
        </a>
      )}
      <div className="panel-caption">
        <p className="panel-summary">
          <strong>{project.name}</strong> {project.summary}
        </p>
        <ul className="panel-stack">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="panel-links">
          {project.links.map((link) => (
            <OutLink key={link.href} {...link} />
          ))}
        </div>
      </div>
    </>
  );
}

function MorePanel({ repos }: { repos: Repo[] }) {
  return (
    <>
      <ul className="repos">
        {repos.map((repo) => (
          <li key={repo.name}>
            <a href={repo.url} target="_blank" rel="noopener noreferrer">
              <span className="repo-name">{repo.name}</span>
              <span className="repo-meta">
                {[repo.language, monthYear.format(new Date(repo.updatedAt))]
                  .filter(Boolean)
                  .join(", ")}
              </span>
              <span className="repo-description">{repo.description}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="panel-caption">
        <p className="panel-summary">
          <strong>More</strong> of what I’m building, straight from GitHub.
        </p>
        <div className="panel-links">
          <OutLink label="All repositories" href={profile.links.github} />
        </div>
      </div>
    </>
  );
}

export function Shelf({ repos }: { repos: Repo[] }) {
  const [active, setActive] = useState(0);
  const [ajar, setAjar] = useState<number | null>(null);
  const rootRef = useRef<HTMLElement>(null);
  const touchRef = useRef<{ x: number; y: number } | null>(null);

  const open = useCallback((index: number) => {
    const next = Math.min(PANEL_IDS.length - 1, Math.max(0, index));
    setActive(next);
    window.history.replaceState(null, "", `#${PANEL_IDS[next]}`);
  }, []);

  const hover = (index: number, inside: boolean) =>
    setAjar((current) => (inside ? index : current === index ? null : current));

  const activeRef = useRef(active);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);
  const step = useCallback(
    (direction: 1 | -1) => {
      const next = activeRef.current + direction;
      if (next >= 0 && next < PANEL_IDS.length) open(next);
    },
    [open],
  );

  // Shared links such as /#noble open on that project.
  useEffect(() => {
    const readHash = () => {
      const index = PANEL_IDS.indexOf(window.location.hash.slice(1).toLowerCase());
      if (index >= 0) setActive(index);
    };
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const spines = rootRef.current?.querySelectorAll<HTMLButtonElement>(".spine");
      const onSpine = document.activeElement?.classList.contains("spine");
      const next = activeRef.current + direction;
      step(direction);
      if (onSpine) spines?.[next]?.focus();
    };

    // There is nothing to scroll down to, so the wheel moves along the shelf:
    // one panel per gesture, then it waits for the wheel to rest and for most of
    // the slide to pass, so a slow turn doesn't skip a project.
    let total = 0;
    let lastEvent = 0;
    let lastStep = -WHEEL_STEP_MS;
    let spent = false;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      const root = document.documentElement;
      if (root.scrollHeight > root.clientHeight + 1) return;
      const list = (event.target as Element | null)?.closest?.(".repos");
      if (list && list.scrollHeight > list.clientHeight + 1) return;

      if (
        event.timeStamp - lastEvent > WHEEL_PAUSE_MS &&
        event.timeStamp - lastStep > WHEEL_STEP_MS
      ) {
        total = 0;
        spent = false;
      }
      lastEvent = event.timeStamp;
      if (spent) return;
      total += Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (Math.abs(total) < WHEEL_STEP) return;
      spent = true;
      lastStep = event.timeStamp;
      step(total > 0 ? 1 : -1);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("wheel", onWheel);
    };
  }, [step]);

  const onTouchStart = (event: TouchEvent) => {
    const touch = event.touches[0];
    touchRef.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
  };
  const onTouchEnd = (event: TouchEvent) => {
    const start = touchRef.current;
    const touch = event.changedTouches[0];
    touchRef.current = null;
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  };

  return (
    <main
      ref={rootRef}
      className="shelf"
      aria-label="Projects"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="shelf-track"
        style={{ "--count": PANEL_IDS.length, "--doors": doorSizes(active, ajar) } as CSSProperties}
      >
        {projects.map((project, index) => (
          <Panel
            key={project.id}
            id={project.id}
            name={project.name}
            color={project.color}
            mark={<Image src={project.logo} alt="" width={56} height={56} unoptimized />}
            open={active === index}
            onOpen={() => open(index)}
            onHover={(inside) => hover(index, inside)}
          >
            <ProjectPanel project={project} open={active === index} first={index === 0} />
          </Panel>
        ))}
        <Panel
          id={MORE_ID}
          name="More"
          mark={<GitHubIcon />}
          open={active === projects.length}
          onOpen={() => open(projects.length)}
          onHover={(inside) => hover(projects.length, inside)}
        >
          <MorePanel repos={repos} />
        </Panel>
      </div>
    </main>
  );
}
