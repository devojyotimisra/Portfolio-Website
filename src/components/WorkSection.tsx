import { useState } from "react"
import { ArrowRight, Lock } from "lucide-react"
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { PROJECTS, type ProjectCategory, type ProjectItem } from "@/data/portfolio"
import { ProjectVisual } from "@/components/ProjectVisual"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

type FilterValue = "all" | ProjectCategory

function ProjectCard({
  project,
  wide = false,
}: {
  project: ProjectItem
  wide?: boolean
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0.9, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      className={wide ? "h-full md:col-span-2" : "h-full"}
    >
      <Link
        to={`/projects/${project.slug}`}
        className={
          wide
            ? "group surface-card surface-card-hover grid h-full grid-cols-1 overflow-hidden md:grid-cols-[1fr_1.15fr] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            : "group surface-card surface-card-hover flex h-full flex-col overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        }
      >
        {/* Dedicated non-overlapping media frame */}
        <div
          className={
            wide
              ? "border-b border-white/[0.06] md:border-b-0 md:border-r"
              : "border-b border-white/[0.06]"
          }
        >
          <ProjectVisual type={project.visualType} fill={wide} />
        </div>

        {/* Clean structured body */}
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-zinc-400">
              {project.eyebrow}
            </span>
            {project.badge && (
              <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10px] text-zinc-200">
                {project.status === "preprint" && <Lock className="h-2.5 w-2.5" />}
                {project.badge}
              </span>
            )}
          </div>

          <h3 className="mt-3 text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-white group-hover:text-white transition-colors">
            {project.title}
          </h3>
          <p className="mt-2.5 text-[14.5px] leading-[1.62] text-zinc-400 text-pretty">
            {project.shortDescription}
          </p>

          {/* Key metrics strip in normal document flow */}
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            {project.metrics.slice(0, 2).map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-white/[0.06] bg-white/[0.025] px-3.5 py-2.5"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  {m.label}
                </p>
                <p className="mt-0.5 text-[15px] font-semibold text-zinc-100">
                  {m.value}
                </p>
              </div>
            ))}
          </div>

          {/* Dedicated footer row — zero overlap at any width */}
          <div className="mt-auto pt-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-medium text-white transition-transform duration-200 group-hover:translate-x-0.5">
                Read case study
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}

export function WorkSection() {
  const [filter, setFilter] = useState<FilterValue>("all")

  const filtered =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter)

  const featured = filter === "all" ? filtered[0] : null
  const gridItems = filter === "all" ? filtered.slice(1) : filtered

  return (
    <section
      id="work"
      className="mx-auto w-full max-w-[1160px] scroll-mt-28 px-4 sm:px-6 lg:px-8"
    >
      {/* Clean section header + shadcn filter tabs */}
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
            01 / Selected Work
          </p>
          <h2 className="font-display text-[36px] sm:text-[48px] lg:text-[54px] leading-[1.05] text-white text-balance">
            Systems I have built
          </h2>
          <p className="max-w-[560px] text-[15px] leading-[1.62] text-zinc-400">
            Production research pipelines, deep learning ensembles, and offline tools designed to hold up under real constraints.
          </p>
        </div>

        <Tabs
          value={filter}
          onValueChange={(v) => setFilter(v as FilterValue)}
          className="shrink-0"
        >
          <TabsList aria-label="Filter projects by category">
            <TabsTrigger value="all">All ({PROJECTS.length})</TabsTrigger>
            <TabsTrigger value="research">Research</TabsTrigger>
            <TabsTrigger value="ml">AI &amp; ML</TabsTrigger>
            <TabsTrigger value="systems">Systems</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Featured wide card (All view) */}
      {featured && (
        <motion.article
          initial={{ opacity: 0.9, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6"
        >
          <Link
            to={`/projects/${featured.slug}`}
            className="group surface-card surface-card-hover grid grid-cols-1 overflow-hidden lg:grid-cols-[1.1fr_1fr] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <div className="border-b border-white/[0.06] lg:border-b-0 lg:border-r">
              <ProjectVisual type={featured.visualType} fill />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-9">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-zinc-400">
                    {featured.eyebrow}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-rose-500/25 bg-rose-500/10 px-2.5 py-0.5 font-mono text-[10px] text-rose-200 whitespace-nowrap">
                    Featured · {featured.badge}
                  </span>
                </div>

                <h3 className="mt-4 text-[26px] sm:text-[32px] font-semibold tracking-[-0.025em] leading-[1.15] text-white">
                  {featured.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-zinc-400 text-pretty">
                  {featured.shortDescription}
                </p>

                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3">
                  {featured.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-white/[0.06] bg-white/[0.025] px-3.5 py-3"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        {m.label}
                      </p>
                      <p className="mt-0.5 text-[16px] font-semibold text-white">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {featured.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="btn-primary inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-5 text-[13px] font-medium whitespace-nowrap">
                  Read case study
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </Link>
        </motion.article>
      )}

      {/* Balanced responsive grid (odd final item spans full row cleanly) */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {gridItems.map((project, idx) => (
          <ProjectCard
            key={project.slug}
            project={project}
            wide={gridItems.length % 2 === 1 && idx === gridItems.length - 1}
          />
        ))}
      </div>
    </section>
  )
}
