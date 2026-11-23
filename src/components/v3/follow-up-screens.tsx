import { AnimatePresence, motion } from "motion/react"
import { Check, Clock, MessageSquareQuote, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { useLoopClock } from "./loop-clock"

/**
 * Animated screens for the programs page "follow-up" panel, one week after
 * a session on stress. The tablet shows a participant working through the
 * organization's branded follow-up; the laptop shows the organization's
 * view, where retention and reflections come in.
 *
 * Same conventions as hero-screens: one shared clock, everything sized in
 * cqw so it scales with the device frame.
 */

// ---------------------------------------------------------------- timeline

const LOOP = 20 // seconds
const T = {
  intro: 0,
  start: 2.2, // "Start" button pressed
  q1: 3,
  q1Pick: 4.6,
  q2: 6.6,
  q2Pick: 8.2,
  reflect: 10.2,
  typing: 11,
  done: 14.6, // submitted: dashboard picks up the response
}
const REFLECTION = "Going for a walk and talking to a friend"
const TYPE_SPEED = 0.07 // seconds per character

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

export function TabletFollowUp() {
  const t = useClock()
  const step =
    t >= T.done
      ? "done"
      : t >= T.reflect
        ? "reflect"
        : t >= T.q2
          ? "q2"
          : t >= T.q1
            ? "q1"
            : "intro"
  const index = { intro: -1, q1: 0, q2: 1, reflect: 2, done: 3 }[step]

  return (
    <div className="@container size-full bg-gradient-to-b from-orange-50 to-white">
      <div className="flex h-full flex-col p-[6cqw] text-[4.6cqw] text-foreground">
        {/* top bar: the organization's own mark, not PatchUp's */}
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-[2cqw] font-semibold text-orange-700">
            <OrgMark className="size-[7cqw] rounded-[1.8cqw] text-[3cqw]" />
            Your Organization
          </span>
          {step !== "intro" && (
            <span className="flex gap-[1.5cqw]">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={cn(
                    "h-[2cqw] rounded-full transition-all duration-300",
                    i < index
                      ? "w-[2cqw] bg-orange-400"
                      : i === index
                        ? "w-[6cqw] bg-orange-500"
                        : "w-[2cqw] bg-orange-200"
                  )}
                />
              ))}
            </span>
          )}
        </div>

        <div className="relative mt-[6cqw] flex-1">
          <AnimatePresence mode="wait">
            {step === "intro" && (
              <motion.div key="intro" {...screenFade}>
                <p className="text-[3.8cqw] font-medium text-orange-600">
                  1 week after your session
                </p>
                <p className="mt-[1.5cqw] text-[7cqw] leading-tight font-semibold text-balance">
                  Follow-up: My stress toolkit
                </p>
                <ul className="mt-[5cqw] space-y-[2.5cqw]">
                  {["Quick recap", "Where to find help", "Reflection"].map(
                    (item, i) => (
                      <li
                        key={item}
                        className="flex items-center gap-[2.5cqw] rounded-[3cqw] bg-white px-[3cqw] py-[2.6cqw] ring-1 ring-orange-100"
                      >
                        <span className="flex size-[6cqw] items-center justify-center rounded-full bg-orange-100 text-[3.4cqw] font-semibold text-orange-700">
                          {i + 1}
                        </span>
                        {item}
                      </li>
                    )
                  )}
                </ul>
                <p className="mt-[4cqw] flex items-center gap-[1.5cqw] text-[3.8cqw] text-muted-foreground">
                  <Clock className="size-[4cqw]" /> About 5 minutes
                </p>
                <span
                  className={cn(
                    "mt-[4cqw] flex justify-center rounded-[3cqw] bg-orange-500 py-[3cqw] font-semibold text-white transition-transform duration-200",
                    t >= T.start && "scale-95 bg-orange-600"
                  )}
                >
                  Start
                </span>
              </motion.div>
            )}
            {step === "q1" && (
              <motion.div key="q1" {...screenFade}>
                <Question>Which of these can be a sign of stress?</Question>
                <Options
                  picked={t >= T.q1Pick ? 1 : -1}
                  items={[
                    "Feeling extra hungry",
                    "Trouble sleeping",
                    "Getting taller",
                  ]}
                />
              </motion.div>
            )}
            {step === "q2" && (
              <motion.div key="q2" {...screenFade}>
                <Question>Who could you reach out to for help?</Question>
                <Options
                  picked={t >= T.q2Pick ? 0 : -1}
                  items={[
                    "Someone you trust",
                    "No one, keep it to yourself",
                    "Wait until it goes away",
                  ]}
                />
              </motion.div>
            )}
            {step === "reflect" && (
              <motion.div key="reflect" {...screenFade}>
                <Question>What's helped you handle stress this week?</Question>
                <Typing elapsed={t - T.typing} />
                <span
                  className={cn(
                    "mt-[5cqw] flex justify-center rounded-[3cqw] py-[3cqw] font-semibold transition-colors duration-300",
                    t - T.typing >= REFLECTION.length * TYPE_SPEED
                      ? "bg-orange-500 text-white"
                      : "bg-orange-100 text-orange-300"
                  )}
                >
                  Submit
                </span>
              </motion.div>
            )}
            {step === "done" && (
              <motion.div
                key="done"
                {...screenFade}
                className="flex flex-col items-center pt-[10cqw] text-center"
              >
                <span className="flex size-[16cqw] items-center justify-center rounded-full bg-green-500 text-white">
                  <Check className="size-[9cqw]" strokeWidth={3} />
                </span>
                <p className="mt-[4cqw] text-[7cqw] leading-tight font-semibold">
                  All done!
                </p>
                <p className="mt-[2cqw] text-balance text-muted-foreground">
                  Thanks for keeping the learning going.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

function OrgMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center bg-orange-500 font-bold text-white",
        className
      )}
    >
      YO
    </span>
  )
}

function Question({ children }: { children: string }) {
  return (
    <p className="text-[7cqw] leading-tight font-semibold text-balance">
      {children}
    </p>
  )
}

/** Answer options; the picked one is the correct answer and turns green. */
function Options({ items, picked }: { items: string[]; picked: number }) {
  return (
    <ul className="mt-[6cqw] space-y-[3cqw]">
      {items.map((label, i) => (
        <li
          key={label}
          className={cn(
            "flex items-center justify-between gap-[2.5cqw] rounded-[3cqw] bg-white px-[3.5cqw] py-[3.2cqw] ring-1 transition-all duration-300",
            i === picked
              ? "scale-[1.04] bg-green-50 font-semibold text-green-800 ring-2 ring-green-500"
              : "ring-orange-100"
          )}
        >
          <span className="leading-tight">{label}</span>
          {i === picked && (
            <span className="flex size-[5.5cqw] shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
              <Check className="size-[3.6cqw]" strokeWidth={3} />
            </span>
          )}
        </li>
      ))}
    </ul>
  )
}

function Typing({ elapsed }: { elapsed: number }) {
  const n = Math.max(0, Math.min(REFLECTION.length, Math.floor(elapsed / TYPE_SPEED)))
  const typing = n < REFLECTION.length
  return (
    <div className="mt-[6cqw] min-h-[24cqw] rounded-[3cqw] bg-white p-[3.5cqw] ring-2 ring-orange-300">
      {n === 0 ? (
        <span className="text-muted-foreground/60">Type your answer…</span>
      ) : (
        REFLECTION.slice(0, n)
      )}
      {typing && (
        <span className="ml-[0.5cqw] inline-block h-[5cqw] w-[0.6cqw] translate-y-[0.8cqw] animate-pulse bg-orange-500" />
      )}
    </div>
  )
}

// ------------------------------------------------------------------ laptop

// % correct per concept: at the end of the session vs. one week later.
// "Where to find help" landed poorly in the session, so the follow-up
// reinforced it.
const CONCEPTS = [
  { label: "Signs of stress", session: 91, later: 86 },
  { label: "Where to find help", session: 48, later: 79, reinforced: true },
  { label: "Coping strategies", session: 84, later: 81 },
]

const REFLECTIONS = [
  "Listening to music when things feel like a lot",
  "Writing down what's on my mind before bed",
  "Taking a few slow breaths before something big",
]

export function LaptopFollowUpResults() {
  const t = useClock()
  const submitted = t >= T.done
  const responses = submitted ? 287 : 286
  const feed = submitted ? [REFLECTION, ...REFLECTIONS] : REFLECTIONS

  return (
    <div className="@container size-full bg-slate-50">
      <div className="flex h-full flex-col gap-[1.8cqw] p-[2.6cqw] text-[2.1cqw] text-foreground">
        {/* header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-[1.4cqw]">
            <OrgMark className="size-[4.6cqw] rounded-[1.2cqw] text-[1.9cqw]" />
            <div>
              <p className="text-[1.8cqw] text-muted-foreground">
                Understanding stress and where to find help
              </p>
              <p className="text-[3cqw] leading-tight font-semibold">
                Follow-up results
              </p>
            </div>
          </div>
          <span className="rounded-full bg-orange-100 px-[1.6cqw] py-[0.5cqw] font-medium text-orange-700">
            1 week later
          </span>
        </div>

        {/* stat tiles */}
        <div className="grid grid-cols-3 gap-[1.6cqw]">
          <Stat label="Groups completed" value="12 of 14" />
          <Stat
            label="Participant responses"
            value={String(responses)}
            flash={submitted}
            flashKey={responses}
          />
          <Stat label="Knowledge retained" value="82%" />
        </div>

        <div className="grid flex-1 grid-cols-[1.15fr_1fr] gap-[1.6cqw]">
          {/* retention by concept */}
          <div className="rounded-[1.6cqw] bg-white p-[2cqw] ring-1 ring-slate-200">
            <p className="font-semibold">What participants remember</p>
            <p className="flex items-center gap-[1.6cqw] text-[1.7cqw] text-muted-foreground">
              <span className="flex items-center gap-[0.6cqw]">
                <span className="size-[1.2cqw] rounded-full bg-slate-300" />
                Session
              </span>
              <span className="flex items-center gap-[0.6cqw]">
                <span className="size-[1.2cqw] rounded-full bg-orange-500" />1
                week later
              </span>
            </p>
            <div className="mt-[1.8cqw] space-y-[1.8cqw]">
              {CONCEPTS.map((c) => (
                <div key={c.label}>
                  <p className="flex items-center justify-between text-[1.9cqw]">
                    <span className="font-medium">{c.label}</span>
                    {c.reinforced && (
                      <span className="flex items-center gap-[0.5cqw] rounded-full bg-green-100 px-[1cqw] text-[1.6cqw] font-medium text-green-700">
                        <Sparkles className="size-[1.6cqw]" />
                        Reinforced
                      </span>
                    )}
                  </p>
                  <Bar value={c.session} className="mt-[0.6cqw] bg-slate-300" />
                  <Bar
                    value={c.later}
                    className="mt-[0.5cqw] bg-orange-500"
                    delay={0.3}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* reflections feed */}
          <div className="flex flex-col overflow-hidden rounded-[1.6cqw] bg-white p-[2cqw] ring-1 ring-slate-200">
            <p className="flex items-center gap-[0.8cqw] font-semibold">
              <MessageSquareQuote className="size-[2.4cqw] text-orange-500" />
              Reflections
            </p>
            <ul className="mt-[1.4cqw] space-y-[1.2cqw]">
              <AnimatePresence initial={false}>
                {feed.map((r, i) => (
                  <motion.li
                    key={r}
                    layout
                    initial={{ opacity: 0, y: -8, backgroundColor: "#ffedd5" }}
                    animate={{ opacity: 1, y: 0, backgroundColor: "#f8fafc" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className={cn(
                      "rounded-[1.2cqw] px-[1.4cqw] py-[1cqw] text-[1.9cqw] leading-snug",
                      i === 3 && "opacity-50"
                    )}
                  >
                    “{r}”
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function Bar({
  value,
  className,
  delay = 0,
}: {
  value: number
  className: string
  delay?: number
}) {
  return (
    <div className="flex items-center gap-[1cqw]">
      <div className="h-[1.6cqw] flex-1 overflow-hidden rounded-full bg-slate-100">
        <motion.div
          className={cn("h-full rounded-full", className)}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: "easeOut", delay }}
        />
      </div>
      <span className="w-[4.4cqw] text-right text-[1.7cqw] tabular-nums text-muted-foreground">
        {value}%
      </span>
    </div>
  )
}

function Stat({
  label,
  value,
  flash = false,
  flashKey,
}: {
  label: string
  value: string
  flash?: boolean
  flashKey?: number
}) {
  return (
    <div className="rounded-[1.6cqw] bg-white px-[2cqw] py-[1.6cqw] ring-1 ring-slate-200">
      <p className="text-[1.8cqw] text-muted-foreground">{label}</p>
      <motion.p
        key={flashKey}
        initial={flash ? { scale: 1.15, color: "#f97316" } : false}
        animate={{ scale: 1, color: "#0f172a" }}
        transition={{ duration: 0.6 }}
        className="origin-left text-[3.6cqw] leading-tight font-semibold tabular-nums"
      >
        {value}
      </motion.p>
    </div>
  )
}
