import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  Activity,
  ExternalLink,
  FolderGit2,
  GitFork,
  Github,
  Loader2,
  RefreshCw,
  Star,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

interface GitHubEvent {
  id: string;
  type: string;
  created_at: string;
  repo: {
    name: string;
  };
}

export function GitHubSection() {
  const configuredHandle = portfolioData.contact.githubUsername.trim();
  const [inputHandle, setInputHandle] = useState(configuredHandle);
  const [activeHandle, setActiveHandle] = useState(configuredHandle);
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchGitHubData = useCallback(async (handle: string) => {
    const clean = handle.trim().replace(/^@/, '');
    if (!clean) {
      setUser(null);
      setRepos([]);
      setEvents([]);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const [userRes, reposRes, eventsRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(clean)}`),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(clean)}/repos?sort=updated&per_page=6`
        ),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(clean)}/events/public?per_page=30`
        ),
      ]);

      if (!userRes.ok) {
        if (userRes.status === 404) {
          throw new Error(`GitHub user "${clean}" was not found.`);
        }
        if (userRes.status === 403) {
          throw new Error('GitHub public API rate limit reached. Try again shortly.');
        }
        throw new Error('Unable to load GitHub profile right now.');
      }

      const userData = (await userRes.json()) as GitHubUser;
      const repoData = reposRes.ok ? ((await reposRes.json()) as GitHubRepo[]) : [];
      const eventData = eventsRes.ok ? ((await eventsRes.json()) as GitHubEvent[]) : [];

      setUser(userData);
      setRepos(repoData);
      setEvents(eventData);
      setActiveHandle(clean);
    } catch (err) {
      setUser(null);
      setRepos([]);
      setEvents([]);
      setError(err instanceof Error ? err.message : 'Unable to reach GitHub API.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (configuredHandle) {
      void fetchGitHubData(configuredHandle);
    }
  }, [configuredHandle, fetchGitHubData]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void fetchGitHubData(inputHandle);
  };

  // Compute real 28-day public event density from /events/public (no fabricated stats)
  const activityDays = (() => {
    const counts = new Map<string, number>();
    for (const ev of events) {
      const dayKey = ev.created_at.slice(0, 10);
      counts.set(dayKey, (counts.get(dayKey) || 0) + 1);
    }

    const days: { date: string; count: number }[] = [];
    const today = new Date();
    for (let i = 27; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      days.push({ date: key, count: counts.get(key) || 0 });
    }
    return days;
  })();

  const formatEventLabel = (type: string) => {
    return type.replace(/Event$/, '').replace(/([A-Z])/g, ' $1').trim();
  };

  return (
    <section id="github" className="py-6 sm:py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-blue-400">GitHub Integration</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Live Repository Showcase &amp; Public Activity
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
              Powered directly by the free GitHub REST API with real repository metrics and public activity timestamps—never synthetic numbers.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex w-full items-center gap-2 lg:w-auto">
            <input
              type="text"
              value={inputHandle}
              onChange={(e) => setInputHandle(e.target.value)}
              placeholder="GitHub username"
              aria-label="GitHub username"
              className="min-h-[42px] w-full rounded-xl border border-slate-800 bg-[#0A1020] px-3.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none sm:w-52"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>Load Profile</span>
            </button>
          </form>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-8 rounded-2xl border border-rose-500/40 bg-rose-950/30 p-5 text-sm text-rose-200"
          >
            {error}
          </div>
        )}

        {!user && !loading && !error && (
          <div className="glass-surface mt-8 rounded-2xl p-8">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl space-y-2">
                <div className="flex items-center gap-2.5 text-white">
                  <Github className="h-5 w-5 text-blue-400" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold">
                    Connect Your GitHub Handle
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">
                  To preserve strict factual accuracy, no placeholder GitHub account or fabricated contribution grid is shown by default. Set <code className="font-mono text-xs text-blue-300">contact.githubUsername</code> in <code className="font-mono text-xs text-blue-300">src/data/portfolio.ts</code>, or enter any GitHub username above to preview live API data.
                </p>
              </div>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-700 bg-[#0A1020] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-blue-500 hover:text-white whitespace-nowrap shrink-0"
              >
                <span>Open GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {user && (
          <div className="mt-8 space-y-6">
            {/* Profile Summary + Real 28-Day Public Event Matrix */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="glass-surface-elevated flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
                <div className="flex items-center gap-4">
                  <img
                    src={user.avatar_url}
                    alt={`${user.name || user.login} GitHub avatar`}
                    referrerPolicy="no-referrer"
                    className="h-16 w-16 rounded-xl border border-slate-700 object-cover"
                  />
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-lg font-bold text-white">
                      {user.name || user.login}
                    </h3>
                    <p className="font-mono text-xs text-blue-400">@{user.login}</p>
                  </div>
                </div>

                {user.bio && (
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{user.bio}</p>
                )}

                <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-800/80 pt-4">
                  <div>
                    <p className="font-mono text-lg font-bold tabular-nums text-white">
                      {user.public_repos}
                    </p>
                    <p className="text-xs text-slate-400">Public Repos</p>
                  </div>
                  <div>
                    <p className="font-mono text-lg font-bold tabular-nums text-white">
                      {user.followers}
                    </p>
                    <p className="text-xs text-slate-400">Followers</p>
                  </div>
                  <div>
                    <p className="font-mono text-lg font-bold tabular-nums text-white">
                      {user.following}
                    </p>
                    <p className="text-xs text-slate-400">Following</p>
                  </div>
                </div>

                <a
                  href={user.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#0A1020] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-blue-500"
                >
                  <Github className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  <span>View @{activeHandle} on GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Real 28-Day Public Event Activity */}
              <div className="glass-surface flex flex-col justify-between rounded-2xl p-6 lg:col-span-7">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4 text-blue-400" aria-hidden="true" />
                      <h3 className="font-display text-base font-bold text-white">
                        Recent Public Activity (Last 28 Days)
                      </h3>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-slate-400">
                      {events.length} public events
                    </span>
                  </div>

                  <div
                    aria-label="28-day public GitHub activity grid"
                    className="mt-5 grid grid-cols-7 gap-2 sm:grid-cols-14"
                  >
                    {activityDays.map((day) => {
                      const intensity =
                        day.count === 0
                          ? 'bg-slate-900/90 border-slate-800'
                          : day.count === 1
                            ? 'bg-blue-900/70 border-blue-700/60'
                            : day.count <= 3
                              ? 'bg-blue-600/80 border-blue-500/70'
                              : 'bg-blue-400 border-blue-300';

                      return (
                        <div
                          key={day.date}
                          title={`${day.date}: ${day.count} public event(s)`}
                          className={`aspect-square rounded-md border ${intensity}`}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-800/80 pt-4">
                  <p className="text-xs font-medium text-slate-400">Latest Public Events</p>
                  {events.length === 0 ? (
                    <p className="mt-2 text-xs text-slate-500">
                      No recent public push or repository events returned in the public feed.
                    </p>
                  ) : (
                    <ul className="mt-2 space-y-2">
                      {events.slice(0, 4).map((ev) => (
                        <li
                          key={ev.id}
                          className="flex items-center justify-between gap-4 text-xs"
                        >
                          <span className="truncate text-slate-200">
                            {formatEventLabel(ev.type)} ·{' '}
                            <span className="text-blue-400">{ev.repo.name}</span>
                          </span>
                          <span className="font-mono tabular-nums text-slate-500 shrink-0">
                            {ev.created_at.slice(0, 10)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>

            {/* Public Repositories Grid */}
            {repos.length > 0 && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-surface flex flex-col justify-between rounded-2xl p-5 transition-colors hover:border-blue-500/50"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-sm font-semibold text-white">
                          <FolderGit2 className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />
                          <span className="truncate">{repo.name}</span>
                        </div>
                        <ExternalLink className="h-3.5 w-3.5 text-slate-500 shrink-0" aria-hidden="true" />
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-400 line-clamp-2">
                        {repo.description || 'No repository description provided.'}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                      <span>{repo.language || 'Repository'}</span>
                      <div className="flex items-center gap-3 font-mono tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3 w-3 text-slate-400" aria-hidden="true" />
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3 w-3 text-slate-400" aria-hidden="true" />
                          {repo.forks_count}
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
