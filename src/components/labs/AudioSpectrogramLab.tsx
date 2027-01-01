import { useEffect, useRef, useState } from "react"
import { Mic, Play, Square, Upload } from "lucide-react"

type SourceMode = "idle" | "synth" | "mic" | "file"

function colorForValue(v: number): [number, number, number] {
  const t = Math.max(0, Math.min(1, v / 255))
  if (t < 0.3) {
    const k = t / 0.3
    return [
      Math.round(8 + k * 46),
      Math.round(8 + k * 14),
      Math.round(16 + k * 92),
    ]
  }
  if (t < 0.65) {
    const k = (t - 0.3) / 0.35
    return [
      Math.round(54 + k * 182),
      Math.round(22 + k * 18),
      Math.round(108 - k * 24),
    ]
  }
  const k = (t - 0.65) / 0.35
  return [
    Math.round(236 + k * 19),
    Math.round(40 + k * 172),
    Math.round(84 + k * 66),
  ]
}

export function AudioSpectrogramLab() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const rafRef = useRef<number | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const audioElRef = useRef<HTMLAudioElement | null>(null)
  const synthTimerRef = useRef<number | null>(null)
  const objectUrlRef = useRef<string | null>(null)

  const [mode, setMode] = useState<SourceMode>("idle")
  const [error, setError] = useState<string | null>(null)
  const [stats, setStats] = useState({ peakHz: 0, centroidHz: 0, energy: 0 })

  const stopAll = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    if (synthTimerRef.current !== null) {
      window.clearInterval(synthTimerRef.current)
      synthTimerRef.current = null
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
    if (audioElRef.current) {
      audioElRef.current.pause()
      audioElRef.current = null
    }
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current)
      objectUrlRef.current = null
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => undefined)
      audioCtxRef.current = null
    }
    analyserRef.current = null
    setMode("idle")
  }

  useEffect(() => {
    return () => stopAll()
  }, [])

  const startLoop = (ctx: AudioContext, analyser: AnalyserNode) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const c = canvas.getContext("2d")
    if (!c) return

    c.fillStyle = "#07070b"
    c.fillRect(0, 0, canvas.width, canvas.height)

    const bins = new Uint8Array(analyser.frequencyBinCount)
    const sampleRate = ctx.sampleRate
    const bands = 64
    let tick = 0

    const draw = () => {
      analyser.getByteFrequencyData(bins)
      const w = canvas.width
      const h = canvas.height

      c.drawImage(canvas, -2, 0)

      let maxVal = 0
      let maxIdx = 0
      let weightedSum = 0
      let totalVal = 0

      for (let i = 0; i < bins.length; i++) {
        const v = bins[i]
        if (v > maxVal) {
          maxVal = v
          maxIdx = i
        }
        const hz = (i * sampleRate) / analyser.fftSize
        weightedSum += v * hz
        totalVal += v
      }

      const bandH = h / bands
      for (let b = 0; b < bands; b++) {
        const frac0 = Math.pow(b / bands, 1.85)
        const frac1 = Math.pow((b + 1) / bands, 1.85)
        const i0 = Math.floor(frac0 * (bins.length * 0.72))
        const i1 = Math.max(i0 + 1, Math.floor(frac1 * (bins.length * 0.72)))
        let sum = 0
        for (let i = i0; i < i1; i++) sum += bins[i]
        const avg = sum / (i1 - i0)
        const [r, g, bl] = colorForValue(avg)
        c.fillStyle = `rgb(${r},${g},${bl})`
        c.fillRect(w - 2, h - (b + 1) * bandH, 2, Math.ceil(bandH))
      }

      tick++
      if (tick % 6 === 0) {
        setStats({
          peakHz: Math.round((maxIdx * sampleRate) / analyser.fftSize),
          centroidHz: totalVal ? Math.round(weightedSum / totalVal) : 0,
          energy: Math.round((totalVal / (bins.length * 255)) * 100),
        })
      }

      rafRef.current = requestAnimationFrame(draw)
    }

    rafRef.current = requestAnimationFrame(draw)
  }

  const startSynth = () => {
    stopAll()
    setError(null)
    const AudioCtx = window.AudioContext
    const ctx = new AudioCtx()
    const analyser = ctx.createAnalyser()
    analyser.fftSize = 1024
    analyser.smoothingTimeConstant = 0.72

    const master = ctx.createGain()
    master.gain.value = 0.14
    master.connect(analyser)
    analyser.connect(ctx.destination)

    const notes = [220, 261.63, 329.63, 392.0, 440, 523.25, 392.0, 329.63]
    let step = 0

    const triggerNote = () => {
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const sub = ctx.createOscillator()
      const env = ctx.createGain()
      const freq = notes[step % notes.length]
      osc.type = "sawtooth"
      osc.frequency.setValueAtTime(freq, now)
      sub.type = "sine"
      sub.frequency.setValueAtTime(freq / 2, now)

      const filter = ctx.createBiquadFilter()
      filter.type = "lowpass"
      filter.frequency.setValueAtTime(2200, now)
      filter.frequency.exponentialRampToValueAtTime(420, now + 0.36)

      env.gain.setValueAtTime(0.001, now)
      env.gain.linearRampToValueAtTime(0.9, now + 0.02)
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.38)

      osc.connect(filter)
      sub.connect(filter)
      filter.connect(env)
      env.connect(master)

      osc.start(now)
      sub.start(now)
      osc.stop(now + 0.4)
      sub.stop(now + 0.4)
      step++
    }

    audioCtxRef.current = ctx
    analyserRef.current = analyser
    setMode("synth")
    triggerNote()
    synthTimerRef.current = window.setInterval(triggerNote, 420)
    startLoop(ctx, analyser)
  }

  const startMic = async () => {
    stopAll()
    setError(null)
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Microphone capture is not supported in this browser.")
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const ctx = new window.AudioContext()
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 1024
      analyser.smoothingTimeConstant = 0.72
      const src = ctx.createMediaStreamSource(stream)
      src.connect(analyser)
      streamRef.current = stream
      audioCtxRef.current = ctx
      analyserRef.current = analyser
      setMode("mic")
      startLoop(ctx, analyser)
    } catch {
      setError(
        "Microphone access was declined. Try the built-in synth or upload a file.",
      )
    }
  }

  const handleFile = (file: File | undefined) => {
    if (!file) return
    stopAll()
    setError(null)
    try {
      const url = URL.createObjectURL(file)
      const audio = new Audio(url)
      audio.crossOrigin = "anonymous"
      const ctx = new window.AudioContext()
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 1024
      analyser.smoothingTimeConstant = 0.72
      const src = ctx.createMediaElementSource(audio)
      src.connect(analyser)
      analyser.connect(ctx.destination)

      objectUrlRef.current = url
      audioElRef.current = audio
      audioCtxRef.current = ctx
      analyserRef.current = analyser
      setMode("file")
      audio.play().catch(() => {
        setError("Could not decode that audio file format.")
        stopAll()
      })
      startLoop(ctx, analyser)
    } catch {
      setError("Could not load audio file.")
      stopAll()
    }
  }

  return (
    <div className="surface-card space-y-5 p-5 sm:p-7">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-rose-300">
            Interactive Lab · Web Audio API
          </p>
          <h3 className="mt-1 text-[20px] font-semibold tracking-[-0.02em] text-white">
            Live mel-spaced FFT spectrogram
          </h3>
          <p className="mt-1 text-[13.5px] text-zinc-400">
            Runs 100% in your browser. Trigger a synth pattern, upload an audio
            clip, or use your mic to inspect frequency bands like MashNet.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          {mode === "idle" ? (
            <>
              <button
                type="button"
                onClick={startSynth}
                className="btn-primary inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[12.5px] font-medium cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" />
                Synth demo
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn-ghost inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[12.5px] font-medium cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" />
                Upload clip
              </button>
              <button
                type="button"
                onClick={startMic}
                className="btn-ghost inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[12.5px] font-medium cursor-pointer"
              >
                <Mic className="h-3.5 w-3.5" />
                Mic
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={stopAll}
              className="btn-primary inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[12.5px] font-medium cursor-pointer"
            >
              <Square className="h-3.5 w-3.5" />
              Stop ({mode})
            </button>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        </div>
      </div>

      {error && (
        <p className="rounded-xl border border-rose-500/25 bg-rose-500/10 px-4 py-2.5 text-[13px] text-rose-200">
          {error}
        </p>
      )}

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#07070b]">
        <div className="relative">
          <canvas
            ref={canvasRef}
            width={640}
            height={220}
            className="block h-[180px] sm:h-[220px] w-full"
          />
          {mode === "idle" && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35">
              <p className="rounded-full border border-white/12 bg-black/70 px-4 py-1.5 font-mono text-[11px] text-zinc-300 backdrop-blur-md">
                Press Synth demo, Upload clip, or Mic to start
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-3 divide-x divide-white/[0.07] border-t border-white/[0.07] bg-[#0c0c10] text-center">
          <div className="py-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Peak Freq
            </p>
            <p className="mt-0.5 text-[15px] font-semibold text-white">
              {stats.peakHz} Hz
            </p>
          </div>
          <div className="py-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Centroid
            </p>
            <p className="mt-0.5 text-[15px] font-semibold text-white">
              {stats.centroidHz} Hz
            </p>
          </div>
          <div className="py-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Energy
            </p>
            <p className="mt-0.5 text-[15px] font-semibold text-white">
              {stats.energy}%
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
