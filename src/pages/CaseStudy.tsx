import { lazy, Suspense, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock, Mail } from "lucide-react"
import { Link, Navigate, useParams } from "react-router-dom"
import { PROJECTS } from "@/data/portfolio"
import { ProjectVisual } from "@/components/ProjectVisual"
import { ArchitectureStepper } from "@/components/ArchitectureStepper"
import { DecisionDiff } from "@/components/DecisionDiff"
import { ContactFooter } from "@/components/ContactFooter"

const ThermalLutLab = lazy(() =>
  import("@/components/labs/ThermalLutLab").then((m) => ({
    default: m.ThermalLutLab,
  })),
)
const AudioSpectrogramLab = lazy(() =>
  import("@/components/labs/AudioSpectrogramLab").then((m) => ({
    default: m.AudioSpectrogramLab,
  })),
)
const RagChunkLab = lazy(() =>
  import("@/components/labs/RagChunkLab").then((m) => ({
    default: m.RagChunkLab,
  })),
)

export function CaseStudy() {
  const { slug } = useParams<{ slug: string }>()
  const index = PROJECTS.findIndex((p) => p.slug === slug)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
  }, [slug])

  if (index === -1) {
    return <Navigate to="/" replace />
  }

  const project = PROJECTS[index]
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length]

  const labFallback = (
    <div className="surface-card h-[300px] animate-pulse p-6" />
  )

  return (
    <main className="min-h-screen bg-[#050507] text-[#f4f4f6]">
      <article className="mx-auto w-full max-w-[960px] px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-20">
        <Link
          to="/#work"
          className="btn-ghost inline-flex h-10 items-center gap-2 rounded-full px-4 text-[13px] font-medium mb-10"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to work
        </Link>

        <motion.header
          initial={{ opacity: 0.92, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[11.5px] tracking-[0.08em] uppercase text-zinc-400">
              {project.eyebrow}
            </span>
            {project.badge && (
              <span className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10px] text-zinc-200">
                {project.badge}
              </span>
            )}
          </div>
          <h1 className="font-display text-[40px] sm:text-[56px] lg:text-[64px] leading-[1.04] text-white text-balance">
            {project.title}
          </h1>
          <p className="max-w-[60ch] text-[16px] sm:text-[18px] leading-[1.62] text-zinc-400 text-balance">
            {project.shortDescription}
          </p>
        </motion.header>

        <div className="mt-10 sm:mt-12">
          <ProjectVisual type={project.visualType} variant="hero" />
        </div>

        <div className="surface-card mt-8 grid grid-cols-1 gap-6 p-6 sm:grid-cols-3 sm:p-7">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-wider text-zinc-500">
              My role
            </p>
            <p className="mt-1.5 text-[15px] font-medium text-white">
              {project.role}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-wider text-zinc-500">
              Context / Team
            </p>
            <p className="mt-1.5 text-[15px] font-medium text-white">
              {project.team}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-wider text-zinc-500">
              Timeline
            </p>
            <p className="mt-1.5 text-[15px] font-medium text-white">
              {project.timeline}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="surface-card p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                {metric.label}
              </p>
              <p className="font-display mt-2 text-[26px] sm:text-[30px] leading-none text-white">
                {metric.value}
              </p>
              {metric.detail && (
                <p className="mt-2 text-[12px] text-zinc-400">
                  {metric.detail}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10">
          <ArchitectureStepper stages={project.pipeline} />
        </div>

        <div className="mt-8">
          <DecisionDiff entries={project.diffs} />
        </div>

        {project.slug === "cardiac-thermal-vision" && (
          <div className="mt-10">
            <Suspense fallback={labFallback}>
              <ThermalLutLab />
            </Suspense>
          </div>
        )}

        {project.slug === "mashnet" && (
          <div className="mt-10">
            <Suspense fallback={labFallback}>
              <AudioSpectrogramLab />
            </Suspense>
          </div>
        )}

        {project.slug === "pramaandarshi" && (
          <div className="mt-10">
            <Suspense fallback={labFallback}>
              <RagChunkLab />
            </Suspense>
          </div>
        )}

        {project.status === "preprint" && (
          <div className="mt-5 flex items-start sm:items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-[13.5px] text-zinc-300">
            <Lock className="h-4 w-4 shrink-0 text-zinc-400 mt-0.5 sm:mt-0" />
            <span>
              Full codebase and draft manuscript remain private while
              co-authoring the research paper and preparing the Indian patent
              filing.
            </span>
          </div>
        )}

        <div className="mt-14 space-y-12">
          {project.sections.map((sec) => (
            <section key={sec.heading} className="space-y-4">
              <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] text-white">
                {sec.heading}
              </h2>
              <div className="space-y-4 text-[15.5px] leading-[1.74] text-zinc-300/90 max-w-[70ch]">
                {sec.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {sec.bullets && (
                <ul className="space-y-3 pt-1 max-w-[70ch]">
                  {sec.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-[15px] leading-[1.68] text-zinc-300/90"
                    >
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-12 space-y-6 border-t border-white/[0.08] pt-8">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.kind === "email" ? undefined : "_blank"}
                rel={link.kind === "email" ? undefined : "noreferrer"}
                className="btn-primary inline-flex h-11 items-center gap-2 rounded-full px-6 text-[13.5px] font-medium"
              >
                {link.kind === "email" ? (
                  <Mail className="h-4 w-4" />
                ) : (
                  <ArrowUpRight className="h-4 w-4" />
                )}
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <Link
          to={`/projects/${nextProject.slug}`}
          className="group surface-card surface-card-hover mt-14 flex items-center justify-between gap-4 p-6 sm:p-8"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Next project
            </p>
            <p className="mt-1 text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] text-white">
              {nextProject.title}
            </p>
          </div>
          <span className="btn-ghost flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-1">
            <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      </article>

      <ContactFooter />
    </main>
  )
}
