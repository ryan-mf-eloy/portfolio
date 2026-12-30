import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="not-found">
      <div>
        <h1>This door leads nowhere.</h1>
        <p>The page you’re looking for doesn’t exist, or it moved.</p>
        <Link href="/">Back to the shelf</Link>
      </div>
      <div className="not-found-spines" aria-hidden>
        {projects.map((project) => (
          <span key={project.id} style={{ background: project.color }} />
        ))}
        <span />
      </div>
    </main>
  );
}
