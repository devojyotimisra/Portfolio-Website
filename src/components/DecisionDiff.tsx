import { useState } from "react"
import type { DecisionDiffEntry } from "@/data/portfolio"
import { cn } from "@/lib/utils"

interface DecisionDiffProps {
  entries: DecisionDiffEntry[]
}

type DiffView = "split" | "unified"

export function DecisionDiff({ entries }: DecisionDiffProps) {
  const [view, setView] = useState<DiffView>("split")

  if (!entries.length) return null

  return (
    <div className="surface-card space-y-5 p-5 sm:p-7">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-zinc-400">
            Decision Log · Baseline vs Final
          </p>
          <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-white">
            What changed and why it shipped
          </h3>
        </div>

        <div
          role="group"
          aria-label="Diff view mode"
          className="inline-flex w-fit shrink-0 items-center gap-1 rounded-full border border-white/8 bg-white/[0.04] p-1"
        >
          {(["split", "unified"] as DiffView[]).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={view === mode}
              onClick={() => setView(mode)}
              className={cn(
                "inline-flex h-8 shrink-0 items-center justify-center rounded-full px-3.5 text-[12px] font-medium capitalize transition-colors cursor-pointer",
                view === mode
                  ? "bg-white/14 text-white shadow-sm"
                  : "text-white/56 hover:text-white/90",
              )}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {view === "split" ? (
        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#09090d]">
          <div className="hidden md:grid md:grid-cols-[150px_1fr_1fr] border-b border-white/[0.08] font-mono text-[10px] uppercase tracking-wider text-zinc-500">
            <span className="px-4 py-2.5">Area</span>
            <span className="border-l border-white/[0.07] px-4 py-2.5 text-rose-300/85">
              Baseline
            </span>
            <span className="border-l border-white/[0.07] px-4 py-2.5 text-emerald-300/85">
              Final
            </span>
          </div>

          <div className="divide-y divide-white/[0.07]">
            {entries.map((entry) => (
              <div
                key={entry.area}
                className="grid grid-cols-1 md:grid-cols-[150px_1fr_1fr] text-[13px] leading-relaxed"
              >
                <div className="px-4 pt-3.5 pb-1.5 md:py-3.5 font-mono text-[10.5px] uppercase tracking-wider text-zinc-400">
                  {entry.area}
                </div>
                <div className="flex items-start gap-2 border-t border-white/[0.05] bg-rose-500/[0.04] px-4 py-2.5 md:border-t-0 md:border-l md:py-3.5 text-rose-100/80">
                  <span
                    aria-hidden="true"
                    className="select-none font-mono text-rose-400"
                  >
                    -
                  </span>
                  <span>{entry.before}</span>
                </div>
                <div className="flex items-start gap-2 border-t border-white/[0.05] bg-emerald-500/[0.05] px-4 py-2.5 md:border-t-0 md:border-l md:py-3.5 text-emerald-100/95">
                  <span
                    aria-hidden="true"
                    className="select-none font-mono text-emerald-400"
                  >
                    +
                  </span>
                  <span>{entry.after}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#09090d] font-mono text-[12px] leading-relaxed divide-y divide-white/[0.07]">
          {entries.map((entry) => (
            <div key={entry.area}>
              <div className="bg-white/[0.025] px-4 py-1.5 text-[10px] uppercase tracking-wider text-zinc-500">
                @@ {entry.area} @@
              </div>
              <div className="flex items-start gap-2.5 bg-rose-500/[0.05] px-4 py-2 text-rose-200/85">
                <span aria-hidden="true" className="select-none text-rose-400">
                  -
                </span>
                <span>{entry.before}</span>
              </div>
              <div className="flex items-start gap-2.5 bg-emerald-500/[0.06] px-4 py-2 text-emerald-200">
                <span
                  aria-hidden="true"
                  className="select-none text-emerald-400"
                >
                  +
                </span>
                <span>{entry.after}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
