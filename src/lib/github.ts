import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

const GITHUB_URL = profile.links.github;
const GH_USER = GITHUB_URL.slice(GITHUB_URL.lastIndexOf("/") + 1);
const LIMIT = 4;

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
    name: "Brisa",
    description:
      "A macOS desktop app for general cleanup and system monitoring, inspired by CleanMyMac.",
    language: "Swift",
    url: `${GITHUB_URL}/Brisa`,
    updatedAt: "2026-12-29T01:20:03Z",
  },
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
];

/** Already on the shelf, or this very site. */
const hidden = new Set([...projects.map((project) => project.id), "portfolio"]);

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
