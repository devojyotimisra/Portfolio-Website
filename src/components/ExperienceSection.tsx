import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { motion } from "framer-motion"
import { EXPERIENCE } from "@/data/portfolio"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export function ExperienceSection() {
  const [selected, setSelected] = useState<(typeof EXPERIENCE)[number] | null>(
    null
  )

  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-[1160px] scroll-mt-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mb-10 space-y-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
          02 / Research &amp; Experience
        </p>
        <h2 className="font-display text-[36px] sm:text-[48px] lg:text-[54px] leading-[1.05] text-white text-balance">
          Where I have contributed
        </h2>
      </div>

      {/* Editorial hairline-separated changelog rows */}
      <div className="surface-card divide-y divide-white/[0.07] overflow-hidden">
        {EXPERIENCE.map((exp, idx) => (
          <motion.div
            key={`${exp.org}-${exp.period}`}
            initial={{ opacity: 0.9, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.4,
              delay: idx * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="grid grid-cols-1 gap-4 p-6 sm:p-8 md:grid-cols-[200px_1fr_auto] md:items-start md:gap-8 transition-colors hover:bg-white/[0.02]"
          >
            <div className="space-y-1">
              <p className="font-mono text-[12px] text-zinc-300">
                {exp.period}
              </p>
              <p className="font-mono text-[11px] text-zinc-500">{exp.mode}</p>
            </div>

            <div className="space-y-3 min-w-0">
              <div>
                <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-white">
                  {exp.role}
                </h3>
                <p className="text-[14px] text-zinc-400">{exp.org}</p>
              </div>
              <p className="text-[14.5px] leading-[1.65] text-zinc-300/90 text-pretty max-w-[62ch]">
                {exp.summary}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-1 md:pt-0">
              <button
                type="button"
                onClick={() => setSelected(exp)}
                className="btn-ghost inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[13px] font-medium whitespace-nowrap cursor-pointer"
              >
                Highlights
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => !open && setSelected(null)}
      >
        <DialogContent>
          {selected && (
            <>
              <DialogHeader>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  {selected.period} · {selected.mode}
                </p>
                <DialogTitle>{selected.role}</DialogTitle>
                <DialogDescription className="text-[15px] text-zinc-300">
                  {selected.org}
                </DialogDescription>
              </DialogHeader>
              <ul className="mt-2 space-y-3">
                {selected.highlights.map((bullet, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-[14.5px] leading-relaxed text-zinc-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
