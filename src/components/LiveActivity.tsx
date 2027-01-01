import { useEffect, useState } from "react"
import { ArrowUpRight, Code2, GitBranch, RefreshCw } from "lucide-react"
import { PROFILE } from "@/data/portfolio"

interface GhRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  pushed_at: string
  fork: boolean
}

interface GhSnapshot {
  publicRepos: number
  followers: number
  repos: GhRepo[]
  languages: { name: string; count: number; pct: number }[]
  updatedAt: number
}

const CACHE_KEY = "dm_github_snapshot_v1"
const CACHE_TTL_MS = 30 * 60 * 1000

const LANG_COLORS: Record<string, string> = {
  Python: "bg-sky-400",
  TypeScript: "bg-blue-400",
  JavaScript: "bg-amber-300",
  Vue: "bg-emerald-400",
  C: "bg-zinc-400",
  "C++": "bg-rose-400",
  "Jupyter Notebook": "bg-orange-400",
  HTML: "bg-orange-500",
  CSS: "bg-indigo-400",
}

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.max(1, Math.floor(diff / 60000))
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  if (days < 30) return `${days}d ago`
  const months = Math.floor(days / 30)
  return `${months}mo ago`
}

function readCache(): GhSnapshot | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as GhSnapshot
    if (Date.now() - parsed.updatedAt < CACHE_TTL_MS) return parsed
    return null
  } catch {
    return null
  }
}

async function fetchGithubSnapshot(signal?: AbortSignal): Promise<GhSnapshot> {
  const [userRes, reposRes] = await Promise.all([
    fetch("https://api.github.com/users/devojyotimisra", { signal }),
    fetch(
      "https://api.github.com/users/devojyotimisra/repos?sort=pushed&per_page=20",
      { signal },
    ),
  ])

  if (!userRes.ok || !reposRes.ok) {
    throw new Error("GitHub API unavailable")
  }

  const user = (await userRes.json()) as {
    public_repos: number
    followers: number
  }
  const reposRaw = (await reposRes.json()) as GhRepo[]
  const ownRepos = reposRaw.filter((r) => !r.fork)

  const langCounts = new Map<string, number>()
  for (const repo of ownRepos) {
    if (repo.language) {
      langCounts.set(repo.language, (langCounts.get(repo.language) || 0) + 1)
    }
  }
  const totalLangs = Array.from(langCounts.values()).reduce(
    (sum, n) => sum + n,
    0,
  )
  const languages = Array.from(langCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({
      name,
      count,
      pct: totalLangs ? Math.round((count / totalLangs) * 100) : 0,
    }))

  const snapshot: GhSnapshot = {
    publicRepos: user.public_repos,
    followers: user.followers,
    repos: ownRepos.slice(0, 4),
    languages,
    updatedAt: Date.now(),
  }
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(snapshot))
  } catch {
    return snapshot
  }
  return snapshot
}

export function LiveActivity() {
  const [data, setData] = useState<GhSnapshot | null>(() => readCache())
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">(
    () => (readCache() ? "ready" : "loading"),
  )

  const handleRefresh = async () => {
    setStatus("loading")
    const ctrl = new AbortController()
    const timer = window.setTimeout(() => ctrl.abort(), 6500)
    try {
      const snapshot = await fetchGithubSnapshot(ctrl.signal)
      setData(snapshot)
      setStatus("ready")
    } catch {
      setStatus("error")
    } finally {
      window.clearTimeout(timer)
    }
  }

  useEffect(() => {
    if (readCache()) return
    const ctrl = new AbortController()
    const timer = window.setTimeout(() => ctrl.abort(), 6500)
    let cancelled = false

    fetchGithubSnapshot(ctrl.signal)
      .then((snapshot) => {
        if (!cancelled) {
          setData(snapshot)
          setStatus("ready")
        }
      })
      .catch(() => {
        if (!cancelled) {
          setStatus("error")
        }
      })
      .finally(() => {
        window.clearTimeout(timer)
      })

    return () => {
      cancelled = true
      ctrl.abort()
      window.clearTimeout(timer)
    }
  }, [])

  return (
    <div className="surface-card p-6 sm:p-8 space-y-6">
      <div className="flex flex-col gap-3 border-b border-white/[0.06] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">
            Live Engineering Activity
          </p>
          <h3 className="mt-1.5 text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-white">
            GitHub &amp; competitive programming
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void handleRefresh()}
            disabled={status === "loading"}
            className="btn-ghost inline-flex h-8 items-center gap-1.5 rounded-full px-3 font-mono text-[11px] disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw
              className={`h-3 w-3 ${status === "loading" ? "animate-spin" : ""}`}
            />
            {status === "ready" ? "Cached · Refresh" : "Refresh"}
          </button>
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost inline-flex h-8 items-center gap-1 rounded-full px-3 font-mono text-[11px]"
          >
            GitHub
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          {status === "ready" && data ? (
            <>
              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Public Repos
                  </p>
                  <p className="mt-0.5 text-[22px] font-semibold text-white">
                    {data.publicRepos}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Followers
                  </p>
                  <p className="mt-0.5 text-[22px] font-semibold text-white">
                    {data.followers}
                  </p>
                </div>
                <div className="min-w-[180px] flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Recent Languages
                  </p>
                  <div className="mt-2 flex h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    {data.languages.map((l) => (
                      <span
                        key={l.name}
                        className={LANG_COLORS[l.name] || "bg-zinc-500"}
                        style={{ width: `${Math.max(4, l.pct)}%` }}
                        title={`${l.name} ${l.pct}%`}
                      />
                    ))}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] text-zinc-400">
                    {data.languages.map((l) => (
                      <span
                        key={l.name}
                        className="inline-flex items-center gap-1.5"
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${LANG_COLORS[l.name] || "bg-zinc-500"}`}
                        />
                        {l.name} {l.pct}%
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {data.repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-col justify-between gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-colors hover:border-white/18 hover:bg-white/[0.04]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 truncate text-[14px] font-medium text-white">
                        <GitBranch className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                        <span className="truncate">{repo.name}</span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-colors group-hover:text-white" />
                    </div>
                    <p className="line-clamp-2 text-[12.5px] leading-relaxed text-zinc-400">
                      {repo.description || "Repository on GitHub"}
                    </p>
                    <div className="flex items-center justify-between pt-1 font-mono text-[10px] text-zinc-500">
                      <span>{repo.language || "Mixed"}</span>
                      <span>Updated {relativeTime(repo.pushed_at)}</span>
                    </div>
                  </a>
                ))}
              </div>
            </>
          ) : status === "loading" ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-[104px] animate-pulse rounded-2xl border border-white/[0.06] bg-white/[0.03]"
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 text-[13.5px] text-zinc-400">
              Live GitHub activity is temporarily unavailable or rate-limited.
              Browse repositories directly at{" "}
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="text-white underline underline-offset-4"
              >
                github.com/devojyotimisra
              </a>
              .
            </div>
          )}
        </div>

        <a
          href={PROFILE.socials.leetcode}
          target="_blank"
          rel="noreferrer"
          className="group flex flex-col justify-between gap-5 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition-colors hover:border-white/18 lg:col-span-4"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-zinc-400">
                <Code2 className="h-3.5 w-3.5 text-amber-300" />
                LeetCode
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.05] px-2 py-0.5 font-mono text-[9.5px] text-zinc-400">
                Verified CV
              </span>
            </div>
            <p className="font-display text-[34px] leading-none text-white">
              Top 6.9%
            </p>
            <p className="text-[13.5px] text-zinc-400 leading-relaxed">
              450+ algorithmic problems solved globally with the 200-day
              consistency badge across DP, graphs, trees, and greedy
              optimization.
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.07] pt-3.5 text-[13px] font-medium text-white">
            <span>View live profile</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </a>
      </div>
    </div>
  )
}
