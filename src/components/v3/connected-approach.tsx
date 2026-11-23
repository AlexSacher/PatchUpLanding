import { BarChart3, HeartHandshake, Presentation } from "lucide-react"
import { Panel, Reveal, SectionHeading } from "./primitives"

const stages = [
  {
    icon: Presentation,
    verb: "Deliver",
    detail: "Programs, lessons, and activities",
    tint: "bg-sky-500",
  },
  {
    icon: HeartHandshake,
    verb: "Support",
    detail: "Check-ins and social-emotional skill-building",
    tint: "bg-green-600",
  },
  {
    icon: BarChart3,
    verb: "Understand",
    detail: "Feedback, reporting, and insights",
    tint: "bg-violet-600",
  },
]

// Entry points: people arrive for one feature and grow into the rest.


export default function ConnectedApproach() {
  return (
    <Panel
      id="connected"
      className="bg-gradient-to-b from-[#103D69]/[0.07] to-sky-50/40"
    >
      <SectionHeading
        eyebrow="The bigger picture"
        title="Making each piece part of something bigger"
        body="Well-being support takes many forms. PatchUp connects the activities, programs, and feedback that make up this work, helping organizations see progress and understand their impact over time."
      />

      {/* Deliver → Support → Understand, sitting on a shared foundation */}
      <div className="mx-auto mt-14 max-w-4xl">
        <div className="relative grid gap-4 md:grid-cols-3">
          {/* arrows between stages on wide screens */}
          {/* <span
            aria-hidden
            className="absolute top-1/2 right-[calc(33.333%-0.5rem)] left-[calc(33.333%-0.5rem)] hidden h-px -translate-y-1/2 bg-[#103D69]/20 md:block"
          /> */}
          {stages.map((s, i) => (
            <Reveal
              key={s.verb}
              delay={i * 0.1}
              className="relative z-10 flex flex-col items-center rounded-3xl border bg-white p-6 text-center shadow-sm"
            >
              <span
                className={
                  "flex size-12 items-center justify-center rounded-2xl text-white shadow-md " +
                  s.tint
                }
              >
                <s.icon className="size-6" />
              </span>
              <h3 className="mt-4 text-xl font-semibold">{s.verb}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.detail}</p>
            </Reveal>
          ))}
        </div>

        {/* vertical connectors down to the foundation */}
        <div aria-hidden className="hidden h-6 grid-cols-3 md:grid">
          {stages.map((s) => (
            <span key={s.verb} className="mx-auto h-full w-px bg-[#103D69]/30" />
          ))}
        </div>

        <Reveal
          delay={0.3}
          className="mt-4 rounded-3xl bg-[#103D69] px-8 py-7 text-center text-white md:mt-0"
        >
          <p className="text-sm font-semibold text-[#FFCF5C]">
            Bringing it all together
          </p>
          <p className="mt-1 text-2xl font-semibold tracking-tight">
            One connected platform for a clearer picture of well-being.
          </p>

        </Reveal>
      </div>

      {/* Start anywhere */}

    </Panel>
  )
}
