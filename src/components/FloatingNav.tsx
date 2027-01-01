import { useEffect, useState } from "react"
import { ArrowUpRight, Menu } from "lucide-react"
import { motion } from "framer-motion"
import { useLocation, useNavigate } from "react-router-dom"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { PROFILE, RESUME_URL } from "@/data/portfolio"
import { cn } from "@/lib/utils"

type SectionId = "hero" | "work" | "experience" | "about" | "contact"

const NAV_ITEMS: { id: Exclude<SectionId, "hero">; label: string }[] = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
]

export function FloatingNav() {
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === "/"
  const [scrollActive, setScrollActive] = useState<SectionId>("hero")
  const [menuOpen, setMenuOpen] = useState(false)

  const active: SectionId = isHome
    ? scrollActive
    : location.pathname.startsWith("/projects")
      ? "work"
      : "hero"

  useEffect(() => {
    if (!isHome) return

    const ids: SectionId[] = ["hero", "work", "experience", "about", "contact"]
    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.32
      let current: SectionId = "hero"
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= marker) {
          current = id
        }
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        current = "contact"
      }
      setScrollActive(current)
    }

    updateActive()
    window.addEventListener("scroll", updateActive, { passive: true })
    window.addEventListener("resize", updateActive, { passive: true })
    return () => {
      window.removeEventListener("scroll", updateActive)
      window.removeEventListener("resize", updateActive)
    }
  }, [isHome])

  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: SectionId
  ) => {
    e.preventDefault()
    setMenuOpen(false)
    if (isHome) {
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" })
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" })
      }
      return
    }
    navigate(`/#${id}`)
  }

  return (
    <header className="no-print fixed top-3.5 sm:top-5 inset-x-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="nav-dock pointer-events-auto flex h-[54px] sm:h-[58px] w-full max-w-[660px] items-center justify-between gap-2 rounded-full pl-3 pr-2 sm:pl-4 sm:pr-2.5"
      >
        {/* Monogram mark */}
        <a
          href="/#hero"
          onClick={(e) => handleSectionClick(e, "hero")}
          aria-label="Devojyoti Misra home"
          className="inline-flex h-9 items-center gap-2 rounded-full px-2 text-white transition-opacity hover:opacity-85 shrink-0"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3 5H9.5C12.8137 5 15.5 7.68629 15.5 11V13C15.5 16.3137 12.8137 19 9.5 19H3V5Z"
              fill="currentColor"
            />
            <path
              d="M7.2 9.2H9.2C10.5 9.2 11.4 10.1 11.4 11.4V12.6C11.4 13.9 10.5 14.8 9.2 14.8H7.2V9.2Z"
              fill="#0B0B0F"
            />
            <rect
              x="17.5"
              y="5"
              width="3.5"
              height="14"
              rx="1.75"
              fill="#f43f5e"
            />
          </svg>
          <span className="text-[13px] font-semibold tracking-tight text-white">
            devojyoti
          </span>
        </a>

        {/* Desktop links with Framer Motion active pill */}
        <div className="hidden md:flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => handleSectionClick(e, item.id)}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-200",
                  isActive ? "text-white" : "text-zinc-400 hover:text-white"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white/12 border border-white/10"
                  />
                )}
                {item.label}
              </a>
            )
          })}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1.5 shrink-0">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-1 rounded-full bg-white px-4 text-[13px] font-medium whitespace-nowrap text-zinc-950 transition-colors hover:bg-zinc-200"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          {/* Mobile Drawer Trigger (keeps 360px phones uncramped with 40px+ targets) */}
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/6 text-white hover:bg-white/12 cursor-pointer"
              >
                <Menu className="h-4 w-4" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[84vw] max-w-[340px] border-white/10 bg-[#0b0b0f] text-white p-6"
            >
              <SheetHeader className="p-0 text-left">
                <SheetTitle className="font-display text-3xl text-white">
                  {PROFILE.name}
                </SheetTitle>
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  {PROFILE.role}
                </p>
              </SheetHeader>

              <div className="mt-8 flex flex-col gap-2">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`/#${item.id}`}
                    onClick={(e) => handleSectionClick(e, item.id)}
                    className={cn(
                      "flex h-12 items-center justify-between rounded-2xl px-4 text-[15px] font-medium transition-colors",
                      active === item.id
                        ? "bg-white/12 text-white border border-white/10"
                        : "text-zinc-300 hover:bg-white/6 hover:text-white"
                    )}
                  >
                    <span>{item.label}</span>
                  </a>
                ))}
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 flex h-12 items-center justify-between rounded-2xl bg-white px-4 text-[15px] font-medium text-zinc-950"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-auto border-t border-white/8 pt-5 space-y-2 text-xs text-zinc-400">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Direct
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="block text-sm text-white hover:underline break-all"
                >
                  {PROFILE.email}
                </a>
                <p>{PROFILE.location}</p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
