import { useSyncExternalStore } from "react"

/**
 * One shared animation clock for the mock device screens. A single rAF loop
 * runs while anything is subscribed, quantised to 0.1s so React only
 * re-renders ten times a second. Each scene reads it modulo its own loop
 * length, so screens in the same scene stay in step without being wired
 * together.
 */
let start = 0
let now = 0
let raf = 0
const listeners = new Set<() => void>()

function tick() {
  const t = Math.floor(((performance.now() - start) / 1000) * 10) / 10
  if (t !== now) {
    now = t
    listeners.forEach((l) => l())
  }
  raf = requestAnimationFrame(tick)
}

function subscribe(l: () => void) {
  if (listeners.size === 0) {
    start = performance.now()
    now = 0
    raf = requestAnimationFrame(tick)
  }
  listeners.add(l)
  return () => {
    listeners.delete(l)
    if (listeners.size === 0) cancelAnimationFrame(raf)
  }
}

/** Seconds into the current loop of length `loop`. */
export function useLoopClock(loop: number) {
  const t = useSyncExternalStore(subscribe, () => now)
  return t % loop
}
