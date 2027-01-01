import { useEffect, useMemo, useRef, useState } from "react"
import visualCardiac from "@/assets/visual-cardiac.jpg"
import { cn } from "@/lib/utils"

type LutMode = "ironbow" | "inferno" | "gray"

function lerp(a: number, b: number, t: number) {
  return Math.round(a + (b - a) * t)
}

function buildLut(stops: [number, number, number, number][]): Uint8Array {
  const lut = new Uint8Array(256 * 3)
  for (let i = 0; i < 256; i++) {
    const p = i / 255
    let s0 = stops[0]
    let s1 = stops[stops.length - 1]
    for (let j = 0; j < stops.length - 1; j++) {
      if (p >= stops[j][0] && p <= stops[j + 1][0]) {
        s0 = stops[j]
        s1 = stops[j + 1]
        break
      }
    }
    const span = s1[0] - s0[0] || 1
    const t = Math.max(0, Math.min(1, (p - s0[0]) / span))
    lut[i * 3] = lerp(s0[1], s1[1], t)
    lut[i * 3 + 1] = lerp(s0[2], s1[2], t)
    lut[i * 3 + 2] = lerp(s0[3], s1[3], t)
  }
  return lut
}

const LUTS: Record<LutMode, Uint8Array> = {
  ironbow: buildLut([
    [0, 6, 4, 14],
    [0.24, 58, 12, 108],
    [0.5, 198, 28, 76],
    [0.78, 250, 148, 34],
    [1, 255, 248, 198],
  ]),
  inferno: buildLut([
    [0, 2, 2, 8],
    [0.25, 87, 16, 110],
    [0.55, 188, 55, 84],
    [0.82, 249, 142, 9],
    [1, 252, 255, 164],
  ]),
  gray: buildLut([
    [0, 8, 8, 10],
    [1, 244, 244, 246],
  ]),
}

interface TextureStats {
  meanTemp: number
  stdTemp: number
  contrast: number
  entropy: number
}

function computeTextureStats(
  luma: Uint8Array,
  w: number,
  h: number,
  minC: number,
  maxC: number,
): TextureStats {
  const n = luma.length
  if (!n) return { meanTemp: minC, stdTemp: 0, contrast: 0, entropy: 0 }

  let sum = 0
  const bins = new Uint32Array(32)
  for (let i = 0; i < n; i++) {
    const v = luma[i]
    sum += v
    bins[v >> 3]++
  }
  const mean = sum / n
  let sq = 0
  for (let i = 0; i < n; i++) {
    const d = luma[i] - mean
    sq += d * d
  }
  const std = Math.sqrt(sq / n)

  let pairDiffSq = 0
  let pairs = 0
  const step = Math.max(1, Math.floor(w / 96))
  for (let y = 0; y < h; y += step) {
    const row = y * w
    for (let x = 0; x < w - step; x += step) {
      const g1 = luma[row + x] >> 3
      const g2 = luma[row + x + step] >> 3
      const diff = g1 - g2
      pairDiffSq += diff * diff
      pairs++
    }
  }

  let entropy = 0
  for (let i = 0; i < bins.length; i++) {
    if (bins[i] > 0) {
      const p = bins[i] / n
      entropy -= p * Math.log2(p)
    }
  }

  const range = maxC - minC
  return {
    meanTemp: minC + (mean / 255) * range,
    stdTemp: (std / 255) * range,
    contrast: pairs ? pairDiffSq / pairs : 0,
    entropy,
  }
}

export function ThermalLutLab() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [lumaField, setLumaField] = useState<{
    data: Uint8Array
    w: number
    h: number
  } | null>(null)
  const [lutMode, setLutMode] = useState<LutMode>("ironbow")
  const [minC, setMinC] = useState(14)
  const [maxC, setMaxC] = useState(37)
  const [probe, setProbe] = useState<{
    x: number
    y: number
    temp: number
    luma: number
  } | null>(null)

  useEffect(() => {
    const img = new Image()
    img.src = visualCardiac
    img.onload = () => {
      const targetW = 360
      const targetH = Math.round((img.height / img.width) * targetW)
      const off = document.createElement("canvas")
      off.width = targetW
      off.height = targetH
      const ctx = off.getContext("2d", { willReadFrequently: true })
      if (!ctx) return
      ctx.drawImage(img, 0, 0, targetW, targetH)
      const pixels = ctx.getImageData(0, 0, targetW, targetH).data
      const luma = new Uint8Array(targetW * targetH)
      for (let i = 0; i < luma.length; i++) {
        const r = pixels[i * 4]
        const g = pixels[i * 4 + 1]
        const b = pixels[i * 4 + 2]
        luma[i] = Math.round(0.299 * r + 0.587 * g + 0.114 * b)
      }
      setLumaField({ data: luma, w: targetW, h: targetH })
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!lumaField || !canvas) return
    canvas.width = lumaField.w
    canvas.height = lumaField.h
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const imgData = ctx.createImageData(lumaField.w, lumaField.h)
    const lut = LUTS[lutMode]
    for (let i = 0; i < lumaField.data.length; i++) {
      const idx = lumaField.data[i] * 3
      const out = i * 4
      imgData.data[out] = lut[idx]
      imgData.data[out + 1] = lut[idx + 1]
      imgData.data[out + 2] = lut[idx + 2]
      imgData.data[out + 3] = 255
    }
    ctx.putImageData(imgData, 0, 0)
  }, [lumaField, lutMode])

  const stats = useMemo(() => {
    if (!lumaField) {
      return { meanTemp: 0, stdTemp: 0, contrast: 0, entropy: 0 }
    }
    return computeTextureStats(
      lumaField.data,
      lumaField.w,
      lumaField.h,
      minC,
      maxC,
    )
  }, [lumaField, minC, maxC])

  const updateProbe = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current
    if (!canvas || !lumaField) return
    const rect = canvas.getBoundingClientRect()
    const nx = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
    const ny = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height))
    const px = Math.min(lumaField.w - 1, Math.floor(nx * lumaField.w))
    const py = Math.min(lumaField.h - 1, Math.floor(ny * lumaField.h))
    const value = lumaField.data[py * lumaField.w + px]
    const temp = minC + (value / 255) * (maxC - minC)
    setProbe({ x: px, y: py, temp, luma: value })
  }

  return (
    <div className="surface-card space-y-5 p-5 sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-rose-300">
            Interactive Lab · Client-Side Canvas
          </p>
          <h3 className="mt-1 text-[20px] font-semibold tracking-[-0.02em] text-white">
            256-entry thermal LUT &amp; texture inspector
          </h3>
          <p className="mt-1 max-w-[52ch] text-[13.5px] text-zinc-400">
            Illustrative thermal field mapped through a real 256-entry lookup
            table. Move or tap on the canvas to read calibrated temperature.
          </p>
        </div>

        <div
          role="group"
          aria-label="Thermal colormap selector"
          className="inline-flex w-fit shrink-0 items-center gap-1 rounded-full border border-white/8 bg-white/[0.04] p-1"
        >
          {(
            [
              {
                mode: "ironbow" as LutMode,
                label: "Ironbow",
                swatch: "linear-gradient(135deg,#3a0c6c,#c61c4c,#fa9422)",
              },
              {
                mode: "inferno" as LutMode,
                label: "Inferno",
                swatch: "linear-gradient(135deg,#57106e,#bc3754,#fcffa4)",
              },
              {
                mode: "gray" as LutMode,
                label: "Gray",
                swatch: "linear-gradient(135deg,#18181b,#f4f4f6)",
              },
            ] as const
          ).map(({ mode, label, swatch }) => (
            <button
              key={mode}
              type="button"
              aria-pressed={lutMode === mode}
              onClick={() => setLutMode(mode)}
              className={cn(
                "inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[12px] font-medium transition-colors cursor-pointer",
                lutMode === mode
                  ? "bg-white/14 text-white shadow-sm"
                  : "text-white/56 hover:text-white/90",
              )}
            >
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-full border border-white/20"
                style={{ background: swatch }}
              />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.35fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#060608]">
          <canvas
            ref={canvasRef}
            onPointerMove={(e) => updateProbe(e.clientX, e.clientY)}
            onPointerDown={(e) => updateProbe(e.clientX, e.clientY)}
            onPointerLeave={() => setProbe(null)}
            className="block aspect-[4/3] w-full cursor-crosshair touch-none object-cover"
          />
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] bg-[#0c0c10] px-4 py-2.5 font-mono text-[11px] text-zinc-300">
            <span>
              {probe
                ? `(${probe.x}, ${probe.y}) · LUT ${probe.luma}/255`
                : "Tap or hover canvas to probe pixel"}
            </span>
            <span className="text-emerald-300">
              {probe ? `${probe.temp.toFixed(1)} °C` : `${minC}°C to ${maxC}°C`}
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4">
          <div className="space-y-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
            <div className="space-y-1.5">
              <div className="flex justify-between font-mono text-[11px] text-zinc-400">
                <span>Floor calibration</span>
                <span className="text-white">{minC} °C</span>
              </div>
              <input
                type="range"
                min={5}
                max={24}
                value={minC}
                onChange={(e) => {
                  const next = Number(e.target.value)
                  setMinC(next)
                  if (next >= maxC - 4) setMaxC(next + 4)
                }}
                aria-label="Minimum temperature calibration"
                className="range-slider"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between font-mono text-[11px] text-zinc-400">
                <span>Peak calibration</span>
                <span className="text-white">{maxC} °C</span>
              </div>
              <input
                type="range"
                min={28}
                max={45}
                value={maxC}
                onChange={(e) => {
                  const next = Number(e.target.value)
                  setMaxC(next)
                  if (next <= minC + 4) setMinC(next - 4)
                }}
                aria-label="Maximum temperature calibration"
                className="range-slider"
              />
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
                <span>{minC} °C</span>
                <span className="uppercase tracking-wider">
                  LUT Scale (0 to 255)
                </span>
                <span>{maxC} °C</span>
              </div>
              <div
                className="h-2 w-full overflow-hidden rounded-full ring-1 ring-inset ring-white/10"
                style={{
                  background:
                    lutMode === "ironbow"
                      ? "linear-gradient(to right, #06040e, #3a0c6c, #c61c4c, #fa9422, #fff8c6)"
                      : lutMode === "inferno"
                        ? "linear-gradient(to right, #020208, #57106e, #bc3754, #f98e09, #fcffa4)"
                        : "linear-gradient(to right, #08080a, #f4f4f6)",
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {[
              { label: "Mean Est.", value: `${stats.meanTemp.toFixed(1)} °C` },
              { label: "Spread (σ)", value: `${stats.stdTemp.toFixed(1)} °C` },
              { label: "GLCM Contrast", value: stats.contrast.toFixed(2) },
              {
                label: "Entropy",
                value: `${stats.entropy.toFixed(2)} bits`,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-3"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  {item.label}
                </p>
                <p className="mt-1 text-[16px] font-semibold text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
