import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

const GITHUB_URL = profile.links.github;
const GH_USER = GITHUB_URL.slice(GITHUB_URL.lastIndexOf("/") + 1);
const LIMIT = 3;

export type Repo = {
  name: string;
  description: string;
  language: string | null;
  url: string;
  updatedAt: string;
};

type RawRepo = {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  updated_at: string;
  fork: boolean;
  archived: boolean;
};

/** Real repositories, shown when GitHub is unreachable or rate limited. */
const FALLBACK: Repo[] = [
  {
    name: "Harness",
    description:
      "Local, provider-agnostic control plane for daily development work: shared engineering conventions, memory, search, and specialist agents for Claude Code, Cursor, and Codex CLI.",
    language: "Python",
    url: `${GITHUB_URL}/Harness`,
    updatedAt: "2026-10-05T20:38:58Z",
  },
  {
    name: "Notchly",
    description: "Native macOS meeting assistant that lives near the MacBook notch.",
    language: "Swift",
    url: `${GITHUB_URL}/Notchly`,
    updatedAt: "2026-06-08T01:35:50Z",
  },
  {
    name: "studypath",
    description: "Desktop companion app for a 15-month technical study roadmap.",
    language: "TypeScript",
    url: `${GITHUB_URL}/studypath`,
    updatedAt: "2026-04-21T15:07:54Z",
  },
];

/**
 * Already on the shelf, or this very site. A repository can have another name
 * than its project, so the links count too.
 */
const hidden = new Set([
  "portfolio",
  ...projects.flatMap((project) => [
    project.id,
    ...project.links.map((link) => link.href.split("/").at(-1)?.toLowerCase() ?? ""),
  ]),
]);

export async function getRecentRepos(): Promise<Repo[]> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${GH_USER}/repos?per_page=30&sort=updated`,
      {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);

    const raw = (await response.json()) as RawRepo[];
    const repos = raw
      .filter(
        (repo) =>
          !repo.fork &&
          !repo.archived &&
          repo.description &&
          !hidden.has(repo.name.toLowerCase()),
      )
      .slice(0, LIMIT)
      .map((repo) => ({
        name: repo.name,
        description: repo.description ?? "",
        language: repo.language,
        url: repo.html_url,
        updatedAt: repo.updated_at,
      }));

    return repos.length > 0 ? repos : FALLBACK;
  } catch (error) {
    console.warn("[github] using the saved repository list:", error);
    return FALLBACK;
  }
}
