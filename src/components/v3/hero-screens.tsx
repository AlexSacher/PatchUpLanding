import { AnimatePresence, motion } from "motion/react"
import { Check, Wind } from "lucide-react"
import { cn } from "@/lib/utils"
import { useLoopClock } from "./loop-clock"

/**
 * Animated screen contents for the homepage device scene: the student's
 * tablet runs through a check-in and a breathing square exercise while the
 * teacher's laptop dashboard updates as their answers come in.
 *
 * Both screens read one shared clock so they stay in step without being
 * wired together. Everything inside a screen is sized in cqw (the screen is
 * its own container) so it scales with the device frame.
 */

// ---------------------------------------------------------------- timeline

const LOOP = 22 // seconds
const T = {
  q1: 0, // How are you feeling?
  q1Pick: 1.8,
  q2: 3.2, // Energy
  q2Pick: 4.8,
  q3: 6.2, // Want to reset?
  q3Pick: 7.6,
  submitted: 8.4, // dashboard counts the check-in
  breathe: 9, // breathing square, 4 sides x 2.5s
  done: 19, // thanks screen; dashboard counts the activity
}
const SIDE = 2.5

function useClock() {
  return useLoopClock(LOOP)
}

const screenFade = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.3 },
}

// ------------------------------------------------------------------ tablet

export function TabletCheckin() {
  const t = useClock()
  const step =
    t >= T.done
      ? "done"
      : t >= T.breathe
        ? "breathe"
        : t >= T.q3
          ? "q3"
          : t >= T.q2
            ? "q2"
            : "q1"
  const qIndex = { q1: 0, q2: 1, q3: 2, breathe: 3, done: 3 }[step]

  return (
    <div className="@container size-full bg-gradient-to-b from-sky-50 to-white">
      <div className="flex h-full flex-col p-[6cqw] text-[4.6cqw] text-foreground">
        {/* top bar */}
        <div className="flex items-center justify-between">
          <span className="font-semibold text-sky-700">
            {step === "breathe" || step === "done"
              ? "Calm corner"
              : "Daily check-in"}
          </span>
          <span className="flex gap-[1.5cqw]">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={cn(
                  "h-[2cqw] rounded-full transition-all duration-300",
                  i < qIndex
                    ? "w-[2cqw] bg-sky-400"
                    : i === qIndex
                      ? "w-[6cqw] bg-primary"
                      : "w-[2cqw] bg-sky-200"
                )}
              />
            ))}
          </span>
        </div>

        <div className="relative mt-[6cqw] flex-1">
          <AnimatePresence mode="wait">
            {step === "q1" && (
              <motion.div key="q1" {...screenFade}>
                <Question>How are you feeling today?</Question>
                <Options
                  picked={t >= T.q1Pick ? 1 : -1}
                  items={[
                    ["😄", "Great"],
                    ["🙂", "Okay"],
                    ["😕", "Not great"],
                    ["😢", "Sad"],
                  ]}
                />
              </motion.div>
            )}
            {step === "q2" && (
              <motion.div key="q2" {...screenFade}>
                <Question>How much energy do you have?</Question>
                <Options
                  picked={t >= T.q2Pick ? 2 : -1}
                  items={[
                    ["⚡", "Lots"],
                    ["🔋", "Some"],
                    ["🪫", "Not much"],
                    ["😴", "Tired"],
                  ]}
                />
              </motion.div>
            )}
            {step === "q3" && (
              <motion.div key="q3" {...screenFade}>
                <Question>Want to take a minute to reset?</Question>
                <Options
                  picked={t >= T.q3Pick ? 0 : -1}
                  items={[
                    ["🌬️", "Yes, let's breathe"],
                    ["👍", "I'm good"],
                  ]}
                />
              </motion.div>
            )}
            {step === "breathe" && (
              <motion.div key="breathe" {...screenFade} className="text-center">
                <Breathing elapsed={t - T.breathe} />
              </motion.div>
            )}
            {step === "done" && (
              <motion.div key="done" {...screenFade} className="flex flex-col items-center pt-[10cqw] text-center">
                <span className="flex size-[16cqw] items-center justify-center rounded-full bg-green-500 text-white">
                  <Check className="size-[9cqw]" strokeWidth={3} />
                </span>
                <p className="mt-[4cqw] text-[7cqw] leading-tight font-semibold">
                  Nice work!
                </p>
                <p className="mt-[2cqw] text-muted-foreground">
                  Thanks for checking in today.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

function Question({ children }: { children: string }) {
  return (
    <p className="text-[7cqw] leading-tight font-semibold text-balance">
      {children}
    </p>
  )
}

function Options({
  items,
  picked,
}: {
  items: [string, string][]
  picked: number
}) {
  return (
    <ul className="mt-[6cqw] space-y-[3cqw]">
      {items.map(([emoji, label], i) => (
        <li
          key={label}
          className={cn(
            "flex items-center gap-[2.5cqw] rounded-[3cqw] bg-white px-[3cqw] py-[3cqw] ring-1 transition-all duration-300",
            i === picked
              ? "scale-[1.04] bg-sky-50 font-semibold text-sky-800 ring-2 ring-primary"
              : "ring-sky-100"
          )}
        >
          <span className="text-[6cqw] leading-none">{emoji}</span>
          <span className="leading-tight">{label}</span>
        </li>
      ))}
    </ul>
  )
}

const PHASES = ["Breathe in", "Hold", "Breathe out", "Hold"]

function Breathing({ elapsed }: { elapsed: number }) {
  const phase = Math.min(3, Math.floor(elapsed / SIDE))
  const count = Math.max(1, 4 - Math.floor((elapsed % SIDE) / (SIDE / 4)))
  // Progress along the current side, 0 to 1. Everything below is derived
  // from the shared clock, so the dot can never disagree with the label.
  const f = Math.min(1, (elapsed - phase * SIDE) / SIDE)

  // Dot travels up the left, across the top, down the right, back along
  // the bottom (positions in % of the square).
  const [left, top] = [
    [0, 100 - f * 100],
    [f * 100, 0],
    [100, f * 100],
    [100 - f * 100, 100],
  ][phase]
  // Inner square grows on the in-breath and shrinks on the out-breath.
  const scale = [0.55 + f * 0.45, 1, 1 - f * 0.45, 0.55][phase]

  // The clock ticks every 0.1s; a matching linear transition smooths it.
  const smooth = { transition: "all 100ms linear" }

  return (
    <div>
      <p className="flex items-center justify-center gap-[2cqw] font-semibold text-sky-700">
        <Wind className="size-[5cqw]" /> Breathing square
      </p>
      <p className="mt-[1.5cqw] text-[7cqw] leading-tight font-semibold">
        {PHASES[phase]}{" "}
        <span className="text-primary tabular-nums">{count}</span>
      </p>

      <div className="relative mx-auto mt-[9cqw] size-[60cqw]">
        <div
          className="absolute inset-[6cqw] rounded-[3cqw] bg-sky-200/70"
          style={{ ...smooth, transform: `scale(${scale})` }}
        />
        <div className="absolute inset-0 rounded-[4cqw] border-[1cqw] border-sky-300" />
        <span
          className="absolute size-[7cqw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-md shadow-sky-500/40"
          style={{ ...smooth, left: `${left}%`, top: `${top}%` }}
        />
      </div>
    </div>
  )
}

// ------------------------------------------------------------------ laptop

const BASE_MOODS = [
  { label: "Great", emoji: "😄", n: 8, color: "bg-green-500" },
  { label: "Okay", emoji: "🙂", n: 9, color: "bg-sky-500" },
  { label: "Not great", emoji: "😕", n: 4, color: "bg-amber-400" },
  { label: "Sad", emoji: "😢", n: 2, color: "bg-orange-500" },
]
const CLASS_SIZE = 26
const TREND = [58, 62, 60, 67, 71, 75] // % feeling okay or better, by week

/** `teacherGap` leaves room on the right for the leaning teacher illustration. */
export function LaptopDashboard({ teacherGap = true }: { teacherGap?: boolean } = {}) {
  const t = useClock()
  const submitted = t >= T.submitted
  const activityDone = t >= T.done

  const moods = BASE_MOODS.map((m) =>
    submitted && m.label === "Okay" ? { ...m, n: m.n + 1 } : m
  )
  const checkedIn = moods.reduce((s, m) => s + m.n, 0)
  const okayOrBetter = Math.round(((moods[0].n + moods[1].n) / checkedIn) * 100)
  const max = Math.max(...moods.map((m) => m.n))

  return (
    <div className="@container size-full bg-slate-50">
      <div className="flex h-full flex-col gap-[1.8cqw] p-[2.6cqw] text-[2.1cqw] text-foreground">
        {/* header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[1.8cqw] text-muted-foreground">Grade 5 · Room 12</p>
            <p className="text-[3cqw] leading-tight font-semibold">
              Today's check-in
            </p>
          </div>
          <span className="flex items-center gap-[0.8cqw] rounded-full bg-green-100 px-[1.6cqw] py-[0.5cqw] font-medium text-green-700">
            <span className="relative flex size-[1.2cqw]">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-60" />
              <span className="relative inline-flex size-full rounded-full bg-green-500" />
            </span>
            Live
          </span>
        </div>

        {/* stat tiles */}
        <div className="grid grid-cols-3 gap-[1.6cqw]">
          <Stat
            label="Checked in"
            value={`${checkedIn}/${CLASS_SIZE}`}
            flash={submitted}
            flashKey={checkedIn}
          />
          <Stat
            label="Feeling okay or better"
            value={`${okayOrBetter}%`}
            flash={submitted}
            flashKey={okayOrBetter}
          />
          <Stat
            label="Completed activities"
            value={String(activityDone ? 6 : 5)}
            flash={activityDone}
            flashKey={activityDone ? 6 : 5}
          />
        </div>

        <div className={cn("grid flex-1 grid-cols-[1fr_1fr] gap-[1.6cqw]", teacherGap && "pr-[9cqw]")}>
          {/* mood distribution */}
          <div className="rounded-[1.6cqw] bg-white p-[2cqw] ring-1 ring-slate-200">
            <p className="font-semibold">How the class is feeling</p>
            <div className="mt-[1.8cqw] space-y-[1.4cqw]">
              {moods.map((m) => (
                <div key={m.label} className="flex items-center gap-[1.2cqw]">
                  <span className="w-[3cqw] text-[2.6cqw] leading-none">{m.emoji}</span>
                  <div className="h-[1.8cqw] flex-1 overflow-hidden rounded-full bg-slate-100">
                    <motion.div
                      className={cn("h-full rounded-full", m.color)}
                      initial={{ width: 0 }}
                      animate={{ width: `${(m.n / max) * 100}%` }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                  </div>
                  <span className="w-[2.5cqw] text-right tabular-nums text-muted-foreground">
                    {m.n}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* trend */}
          <div className="flex flex-col rounded-[1.6cqw] bg-white p-[2cqw] ring-1 ring-slate-200">
            <div className="flex items-baseline justify-between">
              <p className="font-semibold">Feeling okay or better</p>
              <p className="text-[1.8cqw] font-medium text-green-600">+17 pts</p>
            </div>
            <p className="text-[1.8cqw] text-muted-foreground">Last 6 weeks</p>
            <TrendChart />
          </div>
        </div>
      </div>
    </div>
  )
}

function Stat({
  label,
  value,
  flash,
  flashKey,
}: {
  label: string
  value: string
  flash: boolean
  flashKey: number
}) {
  return (
    <div className="rounded-[1.6cqw] bg-white px-[2cqw] py-[1.6cqw] ring-1 ring-slate-200">
      <p className="text-[1.8cqw] text-muted-foreground">{label}</p>
      <motion.p
        key={flashKey}
        initial={flash ? { scale: 1.15, color: "#00A2E8" } : false}
        animate={{ scale: 1, color: "#0f172a" }}
        transition={{ duration: 0.6 }}
        className="origin-left text-[3.6cqw] leading-tight font-semibold tabular-nums"
      >
        {value}
      </motion.p>
    </div>
  )
}

function TrendChart() {
  const w = 100
  const h = 44
  const lo = 50
  const hi = 80
  const pts = TREND.map((v, i) => [
    (i / (TREND.length - 1)) * w,
    h - ((v - lo) / (hi - lo)) * h,
  ])
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ")
  const area = `${line} L${w},${h} L0,${h} Z`

  return (
    <svg
      viewBox={`-2 -4 ${w + 4} ${h + 8}`}
      className="mt-[1.4cqw] w-full flex-1"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="hero-trend" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#8b5cf6" stopOpacity="0.3" />
          <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#hero-trend)" />
      <motion.path
        d={line}
        fill="none"
        stroke="#7c3aed"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      />
    </svg>
  )
}
