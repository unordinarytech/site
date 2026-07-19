import { HomeShell } from "./home-shell";
import { getGitHubActivity } from "@/lib/github-activity";

export const revalidate = 900;

export default async function Home() {
  const githubActivity = await getGitHubActivity();

  return <HomeShell githubActivity={githubActivity} />;
}
