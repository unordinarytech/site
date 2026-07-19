const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql";
const REVALIDATE_SECONDS = 15 * 60;

export const githubProfiles = [
  { login: "ronishrohan", name: "Ronish" },
  { login: "kushagra2503", name: "Kushagra" },
  { login: "amoreX", name: "amoreX" },
] as const;

export type GitHubActivity = {
  month: string;
  days: number;
  profiles: Array<{
    login: string;
    name: string;
    dailyCounts: number[];
  }>;
};

type ContributionCalendar = {
  weeks: Array<{
    contributionDays: Array<{
      date: string;
      contributionCount: number;
    }>;
  }>;
};

type GitHubResponse = {
  data?: {
    ronish: { contributionsCollection: { contributionCalendar: ContributionCalendar } } | null;
    kushagra: {
      contributionsCollection: { contributionCalendar: ContributionCalendar };
    } | null;
    amorex: { contributionsCollection: { contributionCalendar: ContributionCalendar } } | null;
  };
};

function currentMonth(now = new Date()) {
  const year = now.getUTCFullYear();
  const monthIndex = now.getUTCMonth();
  const month = `${year}-${String(monthIndex + 1).padStart(2, "0")}`;

  return {
    month,
    from: new Date(Date.UTC(year, monthIndex, 1)).toISOString(),
    to: new Date(Date.UTC(year, monthIndex + 1, 1)).toISOString(),
    days: new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate(),
  };
}

function emptyActivity(now?: Date): GitHubActivity {
  const { month, days } = currentMonth(now);

  return {
    month,
    days,
    profiles: githubProfiles.map((profile) => ({
      ...profile,
      dailyCounts: Array.from({ length: days }, () => 0),
    })),
  };
}

function toDailyCounts(
  calendar: ContributionCalendar | undefined,
  month: string,
  days: number,
) {
  const counts = Array.from({ length: days }, () => 0);

  calendar?.weeks.flatMap((week) => week.contributionDays).forEach((day) => {
    if (!day.date.startsWith(`${month}-`)) return;

    const dayIndex = Number(day.date.slice(-2)) - 1;
    if (dayIndex >= 0 && dayIndex < days) counts[dayIndex] = day.contributionCount;
  });

  return counts;
}

const query = `
  query MonthlyContributions($from: DateTime!, $to: DateTime!) {
    ronish: user(login: "ronishrohan") {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
    }
    kushagra: user(login: "kushagra2503") {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
    }
    amorex: user(login: "amoreX") {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
    }
  }
`;

export async function getGitHubActivity(): Promise<GitHubActivity> {
  const range = currentMonth();
  const fallback = emptyActivity(new Date(range.from));
  const token = process.env.GITHUB_TOKEN;

  if (!token) return fallback;

  try {
    const response = await fetch(GITHUB_GRAPHQL_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        variables: {
          from: range.from,
          to: range.to,
        },
      }),
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!response.ok) return fallback;

    const result = (await response.json()) as GitHubResponse;
    if (!result.data) return fallback;

    const calendars = [
      result.data.ronish?.contributionsCollection.contributionCalendar,
      result.data.kushagra?.contributionsCollection.contributionCalendar,
      result.data.amorex?.contributionsCollection.contributionCalendar,
    ];

    return {
      ...fallback,
      profiles: githubProfiles.map((profile, index) => ({
        ...profile,
        dailyCounts: toDailyCounts(calendars[index], fallback.month, fallback.days),
      })),
    };
  } catch {
    return fallback;
  }
}
