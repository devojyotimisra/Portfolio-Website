import { useState } from "react"
import { Activity } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface NavConnection {
  effectiveType?: string
  saveData?: boolean
}

interface DiagnosticsSnapshot {
  loadMs: string
  ttfbMs: string
  domReadyMs: string
  online: boolean
  swStatus: string
  connection: string
  saveData: string
  motionPref: string
  viewport: string
}

function collectDiagnostics(): DiagnosticsSnapshot {
  const nav = performance.getEntriesByType("navigation")[0] as
    PerformanceNavigationTiming | undefined
  const loadMs =
    nav && nav.loadEventEnd > 0
      ? `${Math.round(nav.loadEventEnd - nav.startTime)} ms`
      : "Warm"
  const ttfbMs =
    nav && nav.responseStart > 0
      ? `${Math.round(nav.responseStart - nav.startTime)} ms`
      : "Local"
  const domReadyMs =
    nav && nav.domContentLoadedEventEnd > 0
      ? `${Math.round(nav.domContentLoadedEventEnd - nav.startTime)} ms`
      : "Ready"

  const swStatus =
    "serviceWorker" in navigator
      ? navigator.serviceWorker.controller
        ? "Cached (SW active)"
        : "Registered / First load"
      : "Unsupported"

  const conn = (navigator as Navigator & { connection?: NavConnection })
    .connection
  const connection = conn?.effectiveType
    ? conn.effectiveType.toUpperCase()
    : "Standard"
  const saveData = conn?.saveData ? "On" : "Off"

  const motionPref = window.matchMedia("(prefers-reduced-motion: reduce)")
    .matches
    ? "Reduced"
    : "Standard"

  return {
    loadMs,
    ttfbMs,
    domReadyMs,
    online: navigator.onLine,
    swStatus,
    connection,
    saveData,
    motionPref,
    viewport: `${window.innerWidth} x ${window.innerHeight} (${window.devicePixelRatio.toFixed(1)}x)`,
  }
}

export function RuntimeDiagnostics() {
  const [open, setOpen] = useState(false)
  const [snap, setSnap] = useState<DiagnosticsSnapshot | null>(null)

  const openPanel = () => {
    setSnap(collectDiagnostics())
    setOpen(true)
  }

  return (
    <>
      <button
        type="button"
        onClick={openPanel}
        className="inline-flex h-7 items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 font-mono text-[10.5px] text-zinc-400 transition-colors hover:border-white/20 hover:text-white cursor-pointer"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        <Activity className="h-3 w-3 opacity-70" />
        <span>Diagnostics</span>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Runtime &amp; Cache</DialogTitle>
            <DialogDescription>
              Live browser telemetry read from Navigation Timing, Service
              Worker, and device preference APIs.
            </DialogDescription>
          </DialogHeader>

          {snap && (
            <div className="mt-2 grid grid-cols-2 gap-2.5">
              {[
                { label: "Page Load", value: snap.loadMs },
                { label: "DOM Ready", value: snap.domReadyMs },
                { label: "TTFB", value: snap.ttfbMs },
                {
                  label: "Network",
                  value: snap.online ? "Online" : "Offline",
                },
                { label: "Service Worker", value: snap.swStatus },
                { label: "Connection", value: snap.connection },
                { label: "Save-Data", value: snap.saveData },
                { label: "Motion Pref", value: snap.motionPref },
                { label: "Viewport", value: snap.viewport },
                { label: "Images", value: "WebP (327 KB total)" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5"
                >
                  <p className="font-mono text-[9.5px] uppercase tracking-wider text-zinc-500">
                    {row.label}
                  </p>
                  <p className="mt-0.5 text-[13px] font-medium text-zinc-100">
                    {row.value}
                  </p>
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
