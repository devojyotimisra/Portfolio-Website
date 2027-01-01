import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { useLocation } from "react-router-dom"
import profilePic from "@/assets/profile-pic.jpg"
import { WorkSection } from "@/components/WorkSection"
import { ExperienceSection } from "@/components/ExperienceSection"
import { AboutSection } from "@/components/AboutSection"
import { ContactFooter } from "@/components/ContactFooter"
import { HERO_SNAPSHOT, PROFILE } from "@/data/portfolio"

function useIstClock() {
  const format = () =>
    new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date())

  const [time, setTime] = useState(format)

  useEffect(() => {
    const id = window.setInterval(() => setTime(format()), 30000)
    return () => window.clearInterval(id)
  }, [])

  return time
}

export function PortfolioHome() {
  const location = useLocation()
  const istTime = useIstClock()

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "")
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
      }, 60)
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
    }
  }, [location.hash])

  return (
    <main className="relative min-h-screen bg-[#050507] text-[#f4f4f6]">
      {/* Architectural micro-grid backdrop scoped to top fold */}
      <div
        aria-hidden="true"
        className="bg-engineering-grid pointer-events-none absolute inset-x-0 top-0 h-[860px] opacity-80"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 72% at 50% 18%, black 15%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 72% at 50% 18%, black 15%, transparent 78%)",
        }}
      />
      {/* Subtle wide aurora wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px]"
        style={{
          background:
            "radial-gradient(ellipse 60% 52% at 68% 0%, rgba(244, 63, 94, 0.16) 0%, rgba(56, 189, 248, 0.08) 42%, transparent 76%)",
        }}
      />

      {/* HERO — Asymmetric Split Bento (instant first-paint legibility) */}
      <section
        id="hero"
        className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-40 pb-16"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0.92, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status pill with live IST clock */}
            <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl sm:rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-2 sm:py-1.5 font-mono text-[11px] text-zinc-300 backdrop-blur-md">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.75)]" />
                <span>Open to 2027 AI/ML roles</span>
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-zinc-600">
                ·
              </span>
              <span className="text-zinc-400 pl-4 sm:pl-0">
                Durgapur, IN · {istTime} IST
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-[46px] sm:text-[64px] lg:text-[76px] leading-[1.0] tracking-tight text-white text-balance">
                {PROFILE.name}
              </h1>
              <p className="text-[21px] sm:text-[26px] lg:text-[28px] font-medium tracking-[-0.025em] leading-[1.28] text-zinc-200 text-balance max-w-[26ch]">
                {PROFILE.heroHeadline}
              </p>
              <p className="text-[15.5px] sm:text-[16.5px] leading-[1.66] text-zinc-400 max-w-[54ch] text-pretty">
                {PROFILE.heroSubtitle}
              </p>
            </div>
          </motion.div>

          {/* Right Identity Card framing candid portrait cleanly */}
          <motion.div
            initial={{ opacity: 0.94, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="surface-card mx-auto w-full max-w-[390px] lg:ml-auto lg:mr-0 overflow-hidden p-3 sm:p-3.5">
              <div className="aspect-square w-full overflow-hidden rounded-[18px] border border-white/[0.08] bg-zinc-950">
                <img
                  src={profilePic}
                  alt="Devojyoti Misra"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="mt-3.5 space-y-2.5 px-2 pb-1.5">
                <div>
                  <p className="text-[16px] font-semibold tracking-[-0.015em] text-white">
                    {PROFILE.name}
                  </p>
                  <p className="font-mono text-[11px] text-zinc-400">
                    {PROFILE.role}
                  </p>
                </div>

                <div className="w-full divide-y divide-white/[0.06] border-t border-white/[0.07] text-[12.5px]">
                  <div className="flex items-center justify-between py-2 gap-3">
                    <span className="font-mono text-[10.5px] uppercase tracking-wider text-zinc-500">
                      IIT Madras
                    </span>
                    <span className="text-zinc-200">B.S. Data Science · 9.47</span>
                  </div>
                  <div className="flex items-center justify-between py-2 gap-3">
                    <span className="font-mono text-[10.5px] uppercase tracking-wider text-zinc-500">
                      Burdwan Univ.
                    </span>
                    <span className="text-zinc-200">B.E. CSE (Hons) · 9.44</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 gap-3">
                    <span className="font-mono text-[10.5px] uppercase tracking-wider text-zinc-500">
                      Honors
                    </span>
                    <span className="text-zinc-200">SIH Finalist · Dept. Rank 2</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quiet personal snapshot band */}
        <div className="mt-16 grid grid-cols-1 gap-6 border-y border-white/[0.08] py-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {HERO_SNAPSHOT.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-zinc-500">
                {item.label}
              </p>
              <p className="text-[13.5px] leading-[1.58] text-zinc-200/90 text-pretty">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Main Content Flow — disciplined modern rhythm */}
      <div className="space-y-28 sm:space-y-36 lg:space-y-44 pt-12 sm:pt-20 pb-20 sm:pb-28">
        <WorkSection />
        <ExperienceSection />
        <AboutSection />
      </div>

      <ContactFooter />
    </main>
  )
}
