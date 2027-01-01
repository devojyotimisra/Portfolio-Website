import { useState } from "react"
import { ArrowUpRight, Check, Code2, Copy, Mail } from "lucide-react"
import { PROFILE } from "@/data/portfolio"

const SOCIAL_LINKS = [
  { label: "GitHub", href: PROFILE.socials.github },
  { label: "LinkedIn", href: PROFILE.socials.linkedin },
  { label: "Hugging Face", href: PROFILE.socials.huggingface },
  { label: "LeetCode", href: PROFILE.socials.leetcode },
  { label: "IIT Madras", href: PROFILE.socials.iitm },
]

export function ContactFooter() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050507]"
    >
      {/* Subtle wide horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[480px] opacity-85"
        style={{
          background:
            "radial-gradient(ellipse 68% 72% at 50% 100%, rgba(244, 63, 94, 0.24) 0%, rgba(56, 189, 248, 0.1) 44%, transparent 74%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 pb-12">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
            04 / Contact
          </p>
          <h2 className="font-display mt-4 text-[38px] sm:text-[54px] lg:text-[64px] leading-[1.06] text-white text-balance">
            Open for ambitious work.
          </h2>
          <p className="mx-auto mt-5 max-w-[540px] text-[15.5px] sm:text-[17px] leading-[1.62] text-zinc-400">
            Open to ML engineering roles, applied AI research internships, graduate collaborations, and ambitious technical projects.
          </p>

          {/* Clean, clearly spaced action buttons */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="btn-primary inline-flex h-12 items-center gap-2 rounded-full px-7 text-[14px] font-medium whitespace-nowrap"
            >
              <Mail className="h-4 w-4" />
              Email me
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="btn-ghost inline-flex h-12 items-center gap-2 rounded-full px-6 text-[14px] font-medium whitespace-nowrap cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span className="text-emerald-300">Email copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy address</span>
                </>
              )}
            </button>
          </div>

          {/* Crisp labeled social pills */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 text-[13px] font-medium text-zinc-300 transition-colors hover:border-white/20 hover:bg-white/[0.07] hover:text-white whitespace-nowrap"
              >
                {item.label === "LeetCode" && <Code2 className="h-3.5 w-3.5" />}
                <span>{item.label}</span>
                <ArrowUpRight className="h-3 w-3 opacity-65" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom utility bar */}
        <div className="mt-20 flex items-center justify-center border-t border-white/[0.07] pt-7 text-[12.5px] text-zinc-500">
          <p className="text-center">
            © 2027 {PROFILE.name} · {PROFILE.location}
          </p>
        </div>
      </div>
    </footer>
  )
}
