import { useState } from "react"
import { motion } from "framer-motion"
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Check,
  Code2,
  Link2,
  Mail,
  Quote,
} from "lucide-react"
import { useSearchParams } from "react-router-dom"
import hobbyGuitar from "@/assets/hobby-guitar.webp"
import hobbyUkulele from "@/assets/hobby-ukulele.webp"
import hobbyDaw from "@/assets/hobby-daw.webp"
import hobbyEsp32 from "@/assets/hobby-esp32.webp"
import { LiveActivity } from "@/components/LiveActivity"
import {
  CERTIFICATIONS,
  EDUCATION,
  HONORS,
  LANGUAGES,
  PROFILE,
  RECOMMENDATIONS,
  SKILL_GROUPS,
} from "@/data/portfolio"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

const BEYOND_CODE_ITEMS = [
  {
    src: hobbyGuitar,
    title: "Guitar",
    note: "Acoustic sets and vocals",
  },
  {
    src: hobbyUkulele,
    title: "Ukulele",
    note: "Four-string sketches",
  },
  {
    src: hobbyDaw,
    title: "DAW Studio",
    note: "Live routing and reverb",
  },
  {
    src: hobbyEsp32,
    title: "ESP32 Lab",
    note: "IR cloning and wireless",
  },
]

const VALID_TABS = ["honors", "certs", "refs", "stack"]

export function AboutSection() {
  const [eduOpen, setEduOpen] = useState(false)
  const [linkCopied, setLinkCopied] = useState(false)
  const [searchParams, setSearchParams] = useSearchParams()

  const rawTab = searchParams.get("tab")
  const activeTab = rawTab && VALID_TABS.includes(rawTab) ? rawTab : "honors"

  const setActiveTab = (value: string) => {
    const next = new URLSearchParams(searchParams)
    if (value === "honors") next.delete("tab")
    else next.set("tab", value)
    setSearchParams(next, { replace: true })
  }

  const copyTabLink = async () => {
    const url = new URL(window.location.href)
    url.searchParams.set("tab", activeTab)
    url.hash = "about"
    try {
      await navigator.clipboard.writeText(url.toString())
      setLinkCopied(true)
      window.setTimeout(() => setLinkCopied(false), 1800)
    } catch {
      return
    }
  }

  return (
    <section
      id="about"
      className="mx-auto w-full max-w-[1160px] scroll-mt-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mb-10 space-y-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
          03 / Background &amp; Proof
        </p>
        <h2 className="font-display text-[36px] sm:text-[48px] lg:text-[54px] leading-[1.05] text-white text-balance">
          About {PROFILE.firstName}
        </h2>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0.9, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-white">
                Engineering across research and systems
              </h3>
              <div className="mt-4 space-y-4 text-[15px] leading-[1.68] text-zinc-400 text-pretty">
                {PROFILE.aboutParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-5">
              {LANGUAGES.map((lang) => (
                <span
                  key={lang.name}
                  className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300"
                >
                  {lang.name} · {lang.level}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0.9, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.42,
              delay: 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="surface-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/[0.06]">
                <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-white">
                  Education
                </h3>
                <button
                  type="button"
                  onClick={() => setEduOpen(true)}
                  className="btn-ghost inline-flex h-8 shrink-0 items-center gap-1 rounded-full px-3 text-[12px] font-medium whitespace-nowrap cursor-pointer"
                >
                  All 4
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>

              <div className="mt-5 space-y-5">
                {EDUCATION.slice(0, 2).map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-zinc-400">
                        {edu.period}
                      </span>
                      <span className="rounded-full bg-emerald-500/12 border border-emerald-400/20 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                        {edu.score}
                      </span>
                    </div>
                    <p className="mt-2 text-[15px] font-semibold text-white">
                      {edu.degree}
                    </p>
                    <p className="mt-0.5 text-[13px] text-zinc-400">
                      {edu.institution}
                    </p>
                    {edu.minor && (
                      <p className="mt-1 font-mono text-[10.5px] text-zinc-500">
                        {edu.minor}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0.9, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="surface-card p-6 sm:p-8"
        >
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <div className="flex flex-col gap-4 border-b border-white/[0.06] pb-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-white">
                  Credentials &amp; toolkit
                </h3>
                <p className="mt-1 text-[13.5px] text-zinc-400">
                  Verified awards, national certifications, faculty references,
                  and technical stack.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <TabsList aria-label="Credentials and skills">
                  <TabsTrigger value="honors">
                    <Award className="h-3.5 w-3.5" />
                    Honors
                  </TabsTrigger>
                  <TabsTrigger value="certs">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Certs
                  </TabsTrigger>
                  <TabsTrigger value="refs">
                    <Quote className="h-3.5 w-3.5" />
                    Refs
                  </TabsTrigger>
                  <TabsTrigger value="stack">
                    <Code2 className="h-3.5 w-3.5" />
                    Stack
                  </TabsTrigger>
                </TabsList>
                <button
                  type="button"
                  onClick={copyTabLink}
                  aria-label="Copy link to current tab"
                  className="btn-ghost inline-flex h-8 items-center gap-1.5 rounded-full px-3 font-mono text-[10.5px] cursor-pointer"
                >
                  {linkCopied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="h-3 w-3" />
                      <span>Share tab</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <TabsContent value="honors" className="pt-2">
              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                {HONORS.map((honor) => (
                  <div
                    key={honor.title}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 transition-colors hover:border-white/15"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10.5px] uppercase tracking-wider text-zinc-500">
                          {honor.issuer}
                        </span>
                        <span className="font-mono text-[11px] text-zinc-400">
                          {honor.date}
                        </span>
                      </div>
                      <h4 className="text-[15.5px] font-semibold text-white">
                        {honor.title}
                      </h4>
                      <p className="text-[13.5px] leading-relaxed text-zinc-400">
                        {honor.detail}
                      </p>
                    </div>
                    {honor.link && (
                      <a
                        href={honor.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-fit items-center gap-1 font-mono text-[11px] text-zinc-300 transition-colors hover:text-white"
                      >
                        Verify credential
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="certs" className="pt-2">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {CERTIFICATIONS.map((cert) => (
                  <a
                    key={cert.title}
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-col justify-between gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-colors hover:border-white/16 hover:bg-white/[0.04]"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[10px] text-zinc-200 whitespace-nowrap">
                          {cert.badge}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-colors group-hover:text-white" />
                      </div>
                      <p className="text-[14px] font-semibold leading-snug text-white">
                        {cert.title}
                      </p>
                      <p className="font-mono text-[10.5px] text-zinc-500">
                        {cert.issuer} · {cert.date}
                      </p>
                    </div>
                    <p className="text-[12.5px] leading-relaxed text-zinc-400">
                      {cert.detail}
                    </p>
                  </a>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="refs" className="pt-2">
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {RECOMMENDATIONS.map((rec) => (
                  <div
                    key={rec.name}
                    className="flex flex-col justify-between gap-5 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6"
                  >
                    <p className="text-[14.5px] leading-[1.7] text-zinc-300">
                      “{rec.summary}”
                    </p>
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-t border-white/[0.07] pt-4">
                      <div>
                        <p className="text-[15px] font-semibold text-white">
                          {rec.name}
                        </p>
                        <p className="text-[12.5px] text-zinc-400">
                          {rec.role}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] text-zinc-500">
                          {rec.coSigner}
                        </p>
                      </div>
                      <a
                        href={`mailto:${rec.email}`}
                        className="btn-ghost inline-flex h-9 w-fit items-center gap-1.5 rounded-full px-3.5 font-mono text-[11px]"
                      >
                        <Mail className="h-3 w-3" />
                        Email
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="stack" className="pt-2">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.category}
                    className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 space-y-3"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                      {group.category}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/[0.09] bg-white/[0.04] px-3 py-1 text-[12.5px] text-zinc-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>

        <LiveActivity />

        <motion.div
          initial={{ opacity: 0.9, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="surface-card p-6 sm:p-8"
        >
          <div className="flex flex-col gap-4 border-b border-white/[0.06] pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">
                Beyond Code
              </p>
              <h3 className="mt-2 text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-white">
                Music, audio &amp; hardware tinkering
              </h3>
            </div>
            <p className="max-w-[46ch] text-[14px] sm:text-[14.5px] leading-[1.6] text-zinc-400 text-pretty">
              I sing and play acoustic guitar, harmonium, and ukulele, route
              live effects in a DAW, and build small ESP32 hardware circuits on
              the side.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {BEYOND_CODE_ITEMS.map((item) => (
              <figure key={item.title} className="group flex flex-col gap-3">
                <div className="aspect-square w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-950">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <figcaption className="space-y-0.5 px-0.5">
                  <p className="text-[14px] font-medium text-white leading-tight">
                    {item.title}
                  </p>
                  <p className="text-[12.5px] text-zinc-400 leading-snug">
                    {item.note}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/[0.06] pt-4 font-mono text-[11px] text-zinc-500">
            <span>Vocals</span>
            <span aria-hidden="true" className="text-zinc-700">
              ·
            </span>
            <span>Acoustic Guitar</span>
            <span aria-hidden="true" className="text-zinc-700">
              ·
            </span>
            <span>Harmonium</span>
            <span aria-hidden="true" className="text-zinc-700">
              ·
            </span>
            <span>Ukulele</span>
            <span aria-hidden="true" className="text-zinc-700">
              ·
            </span>
            <span>DAW Mixing</span>
            <span aria-hidden="true" className="text-zinc-700">
              ·
            </span>
            <span>ESP32 Circuits</span>
          </div>
        </motion.div>
      </div>

      <Dialog open={eduOpen} onOpenChange={setEduOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Academic History</DialogTitle>
            <DialogDescription>
              Dual undergraduate degrees alongside prior secondary education in
              Durgapur.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-2 space-y-3.5">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <p className="text-[15px] font-semibold text-white">
                    {edu.degree}
                  </p>
                  <span className="font-mono text-[11px] text-zinc-400">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-0.5 text-[13px] text-zinc-400">
                  {edu.fullInstitution}
                </p>
                <p className="mt-2 font-mono text-[11px] text-emerald-300">
                  {edu.score} · {edu.credits}
                </p>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
