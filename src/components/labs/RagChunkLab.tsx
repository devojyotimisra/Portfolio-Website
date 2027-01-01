import { useMemo, useState } from "react"
import { Search } from "lucide-react"
import { cn } from "@/lib/utils"

const SAMPLE_TEXT = `Synthetic forensic transcript excerpt for demonstration.
00:14 Speaker A mentioned meeting near Airport Gate 4 after 21:00 to hand over the hardware drive.
01:02 Call log cross-check links the backup device serial number to an unencrypted note mentioning a late-night bank transfer reference.
02:18 Voice note 07 captured background station announcements along with a second reference to the hardware drive stored inside the locker key pouch.
03:05 Document scan page 12 contains an OCR stamp matching the locker receipt date and a partial bank transfer confirmation code ending in 4092.
04:11 Audio segment 11 closes with Speaker B confirming arrival at Airport Gate 4 ten minutes before departure.`

const QUICK_QUERIES = ["airport gate", "bank transfer", "hardware drive"]

interface Chunk {
  id: number
  start: number
  end: number
  overlapPrefix: string
  body: string
  score: number
  matches: string[]
}

function tokenize(text: string): string[] {
  return text.trim().split(/\s+/).filter(Boolean)
}

function normalize(word: string): string {
  return word.toLowerCase().replace(/[^a-z0-9]/g, "")
}

export function RagChunkLab() {
  const [text, setText] = useState(SAMPLE_TEXT)
  const [chunkSize, setChunkSize] = useState(32)
  const [overlap, setOverlap] = useState(8)
  const [query, setQuery] = useState("bank transfer")

  const safeOverlap = Math.min(overlap, Math.max(0, chunkSize - 4))

  const chunks = useMemo<Chunk[]>(() => {
    const words = tokenize(text)
    if (!words.length) return []

    const stride = Math.max(1, chunkSize - safeOverlap)
    const raw: { id: number; start: number; end: number; tokens: string[] }[] =
      []
    let id = 1
    for (let start = 0; start < words.length; start += stride) {
      const slice = words.slice(start, start + chunkSize)
      if (!slice.length) break
      raw.push({ id, start, end: start + slice.length, tokens: slice })
      id++
      if (start + chunkSize >= words.length) break
    }

    const qTerms = Array.from(
      new Set(
        query
          .split(/\s+/)
          .map(normalize)
          .filter((w) => w.length > 1),
      ),
    )

    const docFreq = new Map<string, number>()
    for (const term of qTerms) {
      let count = 0
      for (const c of raw) {
        if (c.tokens.some((tok) => normalize(tok) === term)) count++
      }
      docFreq.set(term, count)
    }

    const avgLen =
      raw.reduce((sum, c) => sum + c.tokens.length, 0) / (raw.length || 1)
    const N = raw.length || 1

    return raw.map((c, idx) => {
      const overlapCount =
        idx === 0 ? 0 : Math.min(safeOverlap, c.tokens.length)
      const normTokens = c.tokens.map(normalize)
      let score = 0
      const matches: string[] = []
      for (const term of qTerms) {
        const tf = normTokens.filter((tok) => tok === term).length
        if (tf > 0) {
          matches.push(term)
          const df = docFreq.get(term) || 1
          const idf = Math.log((N - df + 0.5) / (df + 0.5) + 1)
          const denom =
            tf + 1.2 * (1 - 0.75 + 0.75 * (c.tokens.length / avgLen))
          score += idf * ((tf * 2.2) / denom)
        }
      }

      return {
        id: c.id,
        start: c.start,
        end: c.end,
        overlapPrefix: c.tokens.slice(0, overlapCount).join(" "),
        body: c.tokens.slice(overlapCount).join(" "),
        score,
        matches,
      }
    })
  }, [text, chunkSize, safeOverlap, query])

  const topScore = Math.max(0, ...chunks.map((c) => c.score))
  const totalWords = tokenize(text).length

  return (
    <div className="surface-card space-y-5 p-5 sm:p-7">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-amber-300">
            Interactive Lab · Local BM25 Retriever
          </p>
          <h3 className="mt-1 text-[20px] font-semibold tracking-[-0.02em] text-white">
            Overlapping RAG chunking simulator
          </h3>
          <p className="mt-1 text-[13.5px] text-zinc-400">
            Synthetic sample transcript only. Adjust window size and overlap to
            see how boundary context stays intact during retrieval.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setChunkSize(120)
            setOverlap(24)
          }}
          className="btn-ghost h-8 w-fit shrink-0 rounded-full px-3.5 font-mono text-[11px] cursor-pointer"
        >
          Larger window preset
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
            <div className="space-y-1.5">
              <div className="flex justify-between font-mono text-[10.5px] text-zinc-400">
                <span>Chunk size</span>
                <span className="text-white">{chunkSize} tok</span>
              </div>
              <input
                type="range"
                min={16}
                max={160}
                step={4}
                value={chunkSize}
                onChange={(e) => setChunkSize(Number(e.target.value))}
                aria-label="Chunk size in tokens"
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between font-mono text-[10.5px] text-zinc-400">
                <span>Overlap</span>
                <span className="text-amber-300">{safeOverlap} tok</span>
              </div>
              <input
                type="range"
                min={0}
                max={48}
                step={2}
                value={safeOverlap}
                onChange={(e) => setOverlap(Number(e.target.value))}
                aria-label="Overlap size in tokens"
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={7}
            aria-label="Sample transcript input"
            className="w-full resize-none rounded-2xl border border-white/10 bg-[#08080c] p-4 font-mono text-[12px] leading-relaxed text-zinc-200 outline-none focus:border-amber-400/50"
          />

          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] text-zinc-500">
            <span>
              {totalWords} words · {chunks.length} chunks
            </span>
            <span>Production pipeline uses 500-token windows</span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search chunks offline..."
              aria-label="Search query"
              className="h-10 w-full rounded-full border border-white/10 bg-[#08080c] pl-10 pr-4 text-[13.5px] text-white placeholder:text-zinc-500 outline-none focus:border-amber-400/50"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {QUICK_QUERIES.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setQuery(preset)}
                className={cn(
                  "rounded-full px-3 py-1 font-mono text-[10.5px] transition-colors cursor-pointer",
                  query === preset
                    ? "bg-amber-400/20 text-amber-200 border border-amber-400/35"
                    : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white",
                )}
              >
                {preset}
              </button>
            ))}
          </div>

          <div className="max-h-[245px] space-y-2.5 overflow-y-auto pr-1">
            {chunks.map((chunk) => {
              const isHit = chunk.score > 0
              const isTop = isHit && chunk.score === topScore
              return (
                <div
                  key={chunk.id}
                  className={cn(
                    "rounded-xl border p-3.5 text-[12px] leading-relaxed transition-colors",
                    isTop
                      ? "border-amber-400/45 bg-amber-400/[0.08]"
                      : isHit
                        ? "border-white/18 bg-white/[0.04]"
                        : "border-white/[0.06] bg-white/[0.015] opacity-70",
                  )}
                >
                  <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-[10px] text-zinc-400">
                    <span>
                      Chunk #{chunk.id} · [{chunk.start}..{chunk.end}]
                    </span>
                    <span
                      className={cn(
                        isTop ? "text-amber-300 font-medium" : "text-zinc-500",
                      )}
                    >
                      score {chunk.score.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-zinc-200">
                    {chunk.overlapPrefix && (
                      <span className="rounded bg-amber-400/20 px-1 text-amber-200">
                        {chunk.overlapPrefix}
                      </span>
                    )}
                    {chunk.overlapPrefix ? " " : ""}
                    {chunk.body}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
