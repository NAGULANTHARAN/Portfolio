// Server-side Vercel Serverless Function for the minimal GitHub Contribution Calendar.
// Keeps GITHUB_TOKEN exclusively on the server and caches responses.

declare const process: { env: Record<string, string | undefined> };

const GITHUB_USERNAME = 'NAGULANTHARAN';
const CACHE_TTL_MS = 1000 * 60 * 15; // 15 minutes

interface CachedPayload {
  ts: number;
  data: unknown;
}

let memoryCache: CachedPayload | null = null;

interface ApiRequest {
  method?: string;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
}

interface GraphQLDay {
  date: string;
  contributionCount: number;
  contributionLevel: string;
}

const LEVEL_MAP: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method && req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  if (memoryCache && Date.now() - memoryCache.ts < CACHE_TTL_MS) {
    res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=1800');
    res.status(200).json(memoryCache.data);
    return;
  }

  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'NAGULANTHARAN-Portfolio',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const userRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers });
    if (!userRes.ok) {
      if (memoryCache) {
        res.status(200).json(memoryCache.data);
        return;
      }
      res.status(502).json({ error: 'GitHub API unavailable' });
      return;
    }

    const user = (await userRes.json()) as {
      login: string;
      avatar_url: string;
      html_url: string;
    };

    let weeks: Array<{ days: Array<{ date: string; count: number; level: number }> }> | null = null;

    if (token) {
      const graphqlQuery = `
        query($login: String!) {
          user(login: $login) {
            contributionsCollection {
              contributionCalendar {
                weeks {
                  contributionDays {
                    date
                    contributionCount
                    contributionLevel
                  }
                }
              }
            }
          }
        }
      `;

      try {
        const gqlRes = await fetch('https://api.github.com/graphql', {
          method: 'POST',
          headers: {
            ...headers,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ query: graphqlQuery, variables: { login: GITHUB_USERNAME } }),
        });

        if (gqlRes.ok) {
          const gqlJson = (await gqlRes.json()) as {
            data?: {
              user?: {
                contributionsCollection?: {
                  contributionCalendar?: {
                    weeks: Array<{ contributionDays: GraphQLDay[] }>;
                  };
                };
              };
            };
          };
          const rawWeeks = gqlJson.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
          if (rawWeeks) {
            weeks = rawWeeks.map((w) => ({
              days: w.contributionDays.map((d) => ({
                date: d.date,
                count: d.contributionCount,
                level: LEVEL_MAP[d.contributionLevel] ?? 0,
              })),
            }));
          }
        }
      } catch {
        weeks = null;
      }
    }

    const payload = {
      login: user.login || GITHUB_USERNAME,
      avatarUrl: user.avatar_url || null,
      htmlUrl: user.html_url || `https://github.com/${GITHUB_USERNAME}`,
      weeks,
    };

    memoryCache = { ts: Date.now(), data: payload };
    res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=1800');
    res.status(200).json(payload);
  } catch {
    if (memoryCache) {
      res.status(200).json(memoryCache.data);
      return;
    }
    res.status(502).json({ error: 'Unable to reach GitHub API' });
  }
}
