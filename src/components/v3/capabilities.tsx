import {
  BarChart3,
  CalendarClock,
  ClipboardCheck,
  MessagesSquare,
  Smile,
  Sparkles,
} from "lucide-react"
import { Reveal, SectionHeading } from "./primitives"

const capabilities = [
  {
    icon: Sparkles,
    title: "Interactive experiences",
    body: "Lessons, activities, and presentations that get everyone participating.",
    tint: "bg-sky-100 text-sky-700",
  },
  {
    icon: Smile,
    title: "Check-ins",
    body: "Quick, private ways for each person to share how they're doing.",
    tint: "bg-orange-100 text-orange-700",
  },
  {
    icon: MessagesSquare,
    title: "Feedback",
    body: "Hear how participants experienced a lesson, session, or program.",
    tint: "bg-amber-100 text-amber-700",
  },
  {
    icon: CalendarClock,
    title: "Follow-up",
    body: "Reinforce key ideas with short activities and resources afterwards.",
    tint: "bg-green-100 text-green-700",
  },
  {
    icon: ClipboardCheck,
    title: "Assessment",
    body: "See what participants learned, and what they remember weeks later.",
    tint: "bg-teal-100 text-teal-700",
  },
  {
    icon: BarChart3,
    title: "Reporting",
    body: "Bring participation, feedback, and progress together in one place.",
    tint: "bg-violet-100 text-violet-700",
  },
]

export default function Capabilities() {
  return (
    <section id="capabilities" className="scroll-mt-24 py-14">
      <div className="mx-auto w-[90%] max-w-6xl">
        <SectionHeading
          eyebrow="What We Offer"
          title="Everything you need, working together"
          body="From interactive activities and check-ins to feedback and reporting, PatchUp brings the tools you need into one connected platform."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <Reveal
              key={c.title}
              delay={(i % 3) * 0.08}
              className="flex gap-4 rounded-2xl border bg-white p-5"
            >
              <span
                className={
                  "flex size-10 shrink-0 items-center justify-center rounded-xl " +
                  c.tint
                }
              >
                <c.icon className="size-5" />
              </span>
              <div>
                <h3 className="font-semibold">{c.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
