import { Identity } from "@/components/identity";
import { Shelf } from "@/components/shelf";
import { getRecentRepos } from "@/lib/github";

export const revalidate = 3600;

export default async function Home() {
  const repos = await getRecentRepos();

  return (
    <div className="page">
      <Identity />
      <Shelf repos={repos} />
    </div>
  );
}
