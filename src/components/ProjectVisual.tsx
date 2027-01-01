import {
  ArrowRight,
  FileAudio,
  FileImage,
  FileText,
  Scale,
  ShieldCheck,
} from "lucide-react"
import visualCardiac from "@/assets/visual-cardiac.webp"
import visualSoil from "@/assets/visual-soil.webp"
import visualMashnet from "@/assets/visual-mashnet.webp"
import visualPronet from "@/assets/visual-pronet.webp"
import type { ProjectItem } from "@/data/portfolio"

interface ProjectVisualProps {
  type: ProjectItem["visualType"]
  variant?: "card" | "hero"
  fill?: boolean
}

export function ProjectVisual({
  type,
  variant = "card",
  fill = false,
}: ProjectVisualProps) {
  const isHero = variant === "hero"

  if (type === "cardiac") {
    return (
      <div
        className={
          isHero
            ? "relative aspect-[4/3] max-h-[520px] w-full overflow-hidden rounded-[22px] border border-white/10 bg-[#070709]"
            : fill
              ? "relative aspect-[16/10] w-full overflow-hidden bg-[#060608] lg:aspect-auto lg:h-full lg:min-h-[380px]"
              : "relative aspect-[16/10] w-full overflow-hidden bg-[#060608]"
        }
      >
        <img
          src={visualCardiac}
          alt="Ex vivo heart infrared thermal segmentation visualization"
          loading={isHero ? "eager" : "lazy"}
          decoding="async"
          className={
            isHero
              ? "h-full w-full object-contain sm:object-cover object-center"
              : "h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          }
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090d]/85 via-transparent to-[#09090d]/35"
        />
        <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full border border-white/12 bg-black/72 px-2.5 py-1 font-mono text-[10px] text-zinc-200 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
          YOLOv26n · EMA
        </div>
        <div className="absolute bottom-3 right-3 rounded-full border border-white/12 bg-black/72 px-2.5 py-1 font-mono text-[10px] text-emerald-300 backdrop-blur-md">
          96.7% mIoU · 9.4 ms
        </div>
      </div>
    )
  }

  if (type === "soil") {
    return (
      <div
        className={
          isHero
            ? "relative overflow-hidden rounded-[22px] border border-white/10 bg-[#06070c]"
            : "relative aspect-[16/10] w-full overflow-hidden bg-[#06070c]"
        }
      >
        <img
          src={visualSoil}
          alt="3D stratified geospatial elevation model representing soil property targets"
          loading={isHero ? "eager" : "lazy"}
          decoding="async"
          className={
            isHero
              ? "h-[320px] sm:h-[440px] w-full object-cover object-center"
              : "h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          }
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090e]/80 via-transparent to-transparent"
        />
        <div className="absolute bottom-3 left-3 rounded-full border border-white/12 bg-black/72 px-2.5 py-1 font-mono text-[10px] text-sky-300 backdrop-blur-md">
          OpenLandMap · 13B+ tuples
        </div>
      </div>
    )
  }

  if (type === "mashnet") {
    return (
      <div
        className={
          isHero
            ? "relative overflow-hidden rounded-[22px] border border-white/10 bg-[#07070b]"
            : "relative aspect-[16/10] w-full overflow-hidden bg-[#07070b]"
        }
      >
        <img
          src={visualMashnet}
          alt="Glowing 128-band audio mel-spectrogram wave"
          loading={isHero ? "eager" : "lazy"}
          decoding="async"
          className={
            isHero
              ? "h-[280px] sm:h-[380px] w-full object-cover object-center"
              : "h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          }
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090d]/75 via-transparent to-transparent"
        />
        <div className="absolute bottom-3 left-3 rounded-full border border-white/12 bg-black/72 px-2.5 py-1 font-mono text-[10px] text-rose-200 backdrop-blur-md">
          128-band Mel · 10 Genres
        </div>
      </div>
    )
  }

  if (type === "pronet") {
    return (
      <div
        className={
          isHero
            ? "relative overflow-hidden rounded-[22px] border border-white/10 bg-[#090b0f]"
            : "relative aspect-[16/10] w-full overflow-hidden bg-[#090b0f]"
        }
      >
        <img
          src={visualPronet}
          alt="3D folded protein secondary structure alpha helices and beta sheets"
          loading={isHero ? "eager" : "lazy"}
          decoding="async"
          className={
            isHero
              ? "h-[300px] sm:h-[400px] w-full object-cover object-center"
              : "h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          }
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090d]/75 via-transparent to-transparent"
        />
        <div className="absolute bottom-3 left-3 rounded-full border border-white/12 bg-black/72 px-2.5 py-1 font-mono text-[10px] text-emerald-300 backdrop-blur-md">
          Q8 / Q3 · +12.2% Macro F1
        </div>
      </div>
    )
  }

  if (type === "pramaandarshi") {
    return (
      <div
        className={
          isHero
            ? "relative flex flex-col justify-center gap-6 overflow-hidden rounded-[22px] border border-white/10 bg-[#0a0a0e] p-8 sm:p-12"
            : "relative flex aspect-[16/10] w-full flex-col items-center justify-center gap-4 overflow-hidden bg-[#09090d] p-5 bg-engineering-grid"
        }
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_65%_at_50%_50%,rgba(245,158,11,0.12),transparent_72%)]"
        />
        <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/25 bg-amber-400/12 text-amber-300">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-2">
          {[
            { icon: FileImage, label: "Florence-2" },
            { icon: FileAudio, label: "Whisper" },
            { icon: FileText, label: "ChromaDB" },
          ].map(({ icon: Icon, label }, idx) => (
            <div key={label} className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#141419] px-3 py-1.5 font-mono text-[10.5px] text-zinc-200">
                <Icon className="h-3 w-3 text-amber-300/80" />
                {label}
              </span>
              {idx < 2 && (
                <ArrowRight className="hidden sm:block h-3 w-3 text-zinc-600" />
              )}
            </div>
          ))}
        </div>
        <p className="relative z-10 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
          Air-gapped · 500-tok chunks · 0 cloud APIs
        </p>
      </div>
    )
  }

  return (
    <div
      className={
        isHero
          ? "relative flex flex-col justify-center gap-6 overflow-hidden rounded-[22px] border border-white/10 bg-[#0a0a0e] p-8 sm:p-12"
          : fill
            ? "relative flex aspect-[16/10] w-full flex-col items-center justify-center gap-4 overflow-hidden bg-[#09090d] p-6 bg-engineering-grid md:aspect-auto md:h-full md:min-h-[260px]"
            : "relative flex aspect-[16/10] w-full flex-col items-center justify-center gap-4 overflow-hidden bg-[#09090d] p-5 bg-engineering-grid"
      }
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_65%_at_50%_50%,rgba(56,189,248,0.12),transparent_72%)]"
      />
      <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/25 bg-sky-400/12 text-sky-300">
        <Scale className="h-6 w-6" />
      </div>
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-2">
        {["Multilingual NLP", "XGBoost + Groq", "350+ BNS"].map((step) => (
          <span
            key={step}
            className="rounded-full border border-white/12 bg-[#141419] px-3 py-1.5 font-mono text-[10.5px] text-zinc-200"
          >
            {step}
          </span>
        ))}
      </div>
      <p className="relative z-10 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
        Smart India Hackathon 2024 · Grand Finalist
      </p>
    </div>
  )
}
