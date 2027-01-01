import { useState } from "react"
import { ArrowRight } from "lucide-react"
import type { PipelineStage } from "@/data/portfolio"
import { cn } from "@/lib/utils"

interface ArchitectureStepperProps {
  stages: PipelineStage[]
}

export function ArchitectureStepper({ stages }: ArchitectureStepperProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = stages[activeIndex] || stages[0]

  if (!stages.length) return null

  return (
    <div className="surface-card space-y-5 p-5 sm:p-7">
      <div className="space-y-1">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-zinc-400">
          Architecture &amp; Trade-Offs
        </p>
        <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-white">
          Tap any stage to inspect design decisions
        </h3>
      </div>

      <div
        role="tablist"
        aria-label="System pipeline stages"
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {stages.map((stage, idx) => {
          const isActive = idx === activeIndex
          return (
            <button
              key={stage.label}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "group relative flex min-h-[76px] flex-col justify-between rounded-2xl border p-4 text-left transition-colors cursor-pointer",
                isActive
                  ? "border-white/28 bg-white/[0.08] text-white"
                  : "border-white/[0.07] bg-white/[0.02] text-zinc-400 hover:border-white/16 hover:text-zinc-200",
              )}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  0{idx + 1} · {stage.kind}
                </span>
                {idx < stages.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden lg:block h-3.5 w-3.5 text-zinc-600"
                  />
                )}
              </div>
              <span className="mt-2 text-[14px] font-semibold leading-snug text-white">
                {stage.label}
              </span>
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        className="grid grid-cols-1 gap-4 rounded-2xl border border-white/[0.08] bg-[#09090d] p-5 md:grid-cols-3"
      >
        <div className="space-y-1.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
            Chosen Design
          </p>
          <p className="text-[13.5px] leading-relaxed text-zinc-200">
            {active.choice}
          </p>
        </div>

        <div className="space-y-1.5 border-t border-white/[0.06] pt-3 md:border-t-0 md:border-l md:pt-0 md:pl-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
            Trade-Off vs Baseline
          </p>
          <p className="text-[13.5px] leading-relaxed text-zinc-300">
            {active.tradeoff}
          </p>
        </div>

        <div className="space-y-1.5 border-t border-white/[0.06] pt-3 md:border-t-0 md:border-l md:pt-0 md:pl-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
            Measured Outcome
          </p>
          <p className="text-[13.5px] font-medium leading-relaxed text-emerald-300">
            {active.outcome}
          </p>
        </div>
      </div>
    </div>
  )
}
