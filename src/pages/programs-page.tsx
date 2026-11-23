import {
  ArrowRight,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Layers,
  Mail,
  MessageCircleQuestion,
  Presentation,
  Repeat,
  Upload,
  Route,
} from "lucide-react"
import { Link } from "react-router-dom"
import PageHero from "@/components/v3/page-hero"
import FeaturesLibrary from "@/components/features-library"
import DeviceScene from "@/components/hero-section/device-scene"
import {
  LaptopFollowUpResults,
  TabletFollowUp,
} from "@/components/v3/follow-up-screens"
import { Panel, Reveal, SectionHeading } from "@/components/v3/primitives"
import CallToActionTwo from "@/components/call-to-action-2"
import FooterSection from "@/components/footer"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/* Hero visual: a follow-up activity arriving for participants,      */
/* branded as the organization's own (white-label).                   */
/* ------------------------------------------------------------------ */

function FollowUpMock() {
  return (
    <div className="relative mx-auto max-w-md">
      {/* The original presentation, behind */}
      <div className="rounded-2xl bg-[#103D69] p-5 text-white shadow-xl shadow-orange-900/10">
        <p className="flex items-center gap-1.5 text-xs text-white/60">
          <Presentation className="size-3.5" /> Your presentation · Live session
        </p>
        <p className="mt-4 text-lg font-semibold">
          Understanding stress and where to find help
        </p>
        <div className="mt-3 space-y-1.5">
          <div className="h-2 w-4/5 rounded-full bg-white/20" />
          <div className="h-2 w-3/5 rounded-full bg-white/20" />
        </div>
        <div className="h-14" />
      </div>

      {/* The follow-up that lands a week later */}
      <div className="relative -mt-12 ml-6 rounded-2xl border bg-white p-5 shadow-2xl shadow-orange-900/15 sm:ml-12">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Mail className="size-3.5" /> To: Session participants
          <span className="ml-auto flex items-center gap-1">
            <CalendarClock className="size-3.5" /> 1 week later
          </span>
        </div>
        <div className="mt-4 flex items-center gap-3">
          {/* white-label: the organization's own mark, not PatchUp's */}
          <span className="flex size-10 items-center justify-center rounded-xl bg-orange-500 text-sm font-bold text-white">
            YO
          </span>
          <div>
            <p className="text-xs text-muted-foreground">From Your Organization</p>
            <p className="font-semibold">Follow-up: My stress toolkit</p>
          </div>
        </div>
        <ul className="mt-4 space-y-1.5 text-sm">
          {[
            "Recap the 3 warning signs of stress",
            "Group activity: build a coping plan",
            "Quick knowledge check",
          ].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-orange-500" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex items-center justify-between">
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="size-3.5" /> 5–10 min · ready to run
          </span>
          <span className="rounded-lg bg-orange-500 px-3 py-1.5 text-xs font-semibold text-white">
            Start activity
          </span>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Three pillars                                                       */
/* ------------------------------------------------------------------ */

const pillars = [
  {
    icon: Presentation,
    title: "Enhance your existing content",
    body: "Add interactive questions, reflections, and activities to your existing presentations to encourage participation.",
    tint: "bg-primary text-white",
    card: "from-sky-50 to-sky-100/80 ring-sky-200 hover:ring-sky-300",
    href: "#enhance",
    link: "text-sky-700",
  },
  {
    icon: ClipboardCheck,
    title: "Collect feedback and assess learning",
    body: "Gather participant feedback, assess what they've learned, and identify concepts that need reinforcing.",
    tint: "bg-green-600 text-white",
    card: "from-green-50 to-emerald-100/70 ring-green-200 hover:ring-green-300",
    href: "#feedback",
    link: "text-green-700",
  },
  {
    icon: Repeat,
    title: "Extend learning beyond the session",
    body: "Turn your content into custom follow-up activities that reinforce learning and continue engagement after your session.",
    tint: "bg-orange-500 text-white",
    card: "from-orange-50 to-amber-100/70 ring-orange-200 hover:ring-orange-300",
    href: "#follow-up",
    link: "text-orange-700",
  },
]

function Pillars() {
  return (
    <section className="py-20">
      <div className="mx-auto w-[90%] max-w-6xl">
        <SectionHeading
          eyebrow="How PatchUp helps"
          eyebrowIcon={Layers}
          title="Make more of every stage of your program"
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {/* Cards use subgrid so icon, title, body and link rows line up
              across all three, even when only one title wraps. */}
          {pillars.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 0.08}
              className="row-span-4 grid grid-rows-subgrid gap-y-0"
            >
              <Link
                to={p.href}
                className={cn(
                  "group row-span-4 grid grid-rows-subgrid gap-y-0 rounded-3xl bg-gradient-to-b p-7 shadow-sm ring-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-900/10",
                  p.card
                )}
              >
                <span
                  className={cn(
                    "flex size-11 items-center justify-center rounded-2xl shadow-sm",
                    p.tint
                  )}
                >
                  <p.icon className="size-5" />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-muted-foreground">{p.body}</p>
                <span
                  className={cn(
                    "mt-6 inline-flex items-center gap-1 self-end text-sm font-semibold transition-all group-hover:gap-2",
                    p.link
                  )}
                >
                  Learn more <ArrowRight className="size-4" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* From one presentation to lasting engagement                         */
/* ------------------------------------------------------------------ */

const journey = [
  {
    when: "Before",
    icon: Upload,
    title: "Prepare your session",
    body: "Upload your presentation and add interactive questions, activities, and assessments.",
  },
  {
    when: "During",
    icon: MessageCircleQuestion,
    title: "Engage your audience",
    body: "Deliver your presentation, encourage participation, and collect responses in real time.",
  },
  {
    when: "After",
    icon: Repeat,
    title: "Keep the learning going",
    body: "Share custom follow-up activities that facilitators or group leaders can run later to reinforce learning and assess retention.",
  },
  {
    when: "Over time",
    icon: BarChart3,
    title: "Understand your impact",
    body: "Bring participation, feedback, and assessment results together to identify trends and evaluate your programming.",
  },
]

function Journey() {
  return (
    <Panel
      id="journey"
      className="bg-gradient-to-b from-orange-50 to-amber-50/40"
    >
      <SectionHeading
        eyebrow="How it works"
        eyebrowIcon={Route}
        title="From one presentation to lasting engagement"
        className="[&_p:first-child]:text-orange-600"
      />

      <div
        role="list"
        className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4"
      >
        <span
          aria-hidden
          className="absolute top-5 right-[12.5%] left-[12.5%] hidden h-px bg-orange-300 lg:block"
        />
        {journey.map((step, i) => (
          <Reveal key={step.title} delay={i * 0.1}>
            <div
              role="listitem"
              className="relative flex h-full flex-col items-center"
            >
              <span className="relative z-10 flex size-10 items-center justify-center rounded-full bg-orange-500 text-white shadow-md">
                <step.icon className="size-5" />
              </span>
              <div className="mt-5 flex w-full flex-1 flex-col rounded-3xl border border-orange-100 bg-white p-6">
                <p className="text-xs font-semibold tracking-wider text-orange-600 uppercase">
                  {step.when}
                </p>
                <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {step.body}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Why this matters: reach without being in the room */}
      <Reveal
        delay={0.2}
        className="mt-10 grid gap-6 rounded-3xl bg-[#103D69] p-8 text-white md:grid-cols-[1.2fr_1fr] md:items-center"
      >
        <div>
          <h3 className="text-2xl font-semibold tracking-tight">
            Keep delivering value after you've left the room
          </h3>
          <p className="mt-3 text-white/75">
            Extend the reach of your programming with activities that facilitators and group leaders can run on your behalf, keeping participants engaged long after your presentation.
          </p>
        </div>
        <ul className="space-y-3 text-sm">
          {[
            "Follow-ups are delivered under your organization's name",
            "Group leaders get everything they need to run them in minutes",
            "You see participation and responses from every group",
          ].map((item) => (
            <li key={item} className="flex gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#FFCF5C]" />
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </Panel>
  )
}

/* ------------------------------------------------------------------ */
/* Reporting                                                           */
/* ------------------------------------------------------------------ */

const reportStats = [
  { value: "40", label: "Presentations delivered" },
  { value: "1,200", label: "Participants reached" },
  { value: "68%", label: "Follow-up participation" },
  { value: "+18 pts", label: "Change in knowledge check scores" },
]

function Reporting() {
  return (
    <section className="py-20">
      <div className="mx-auto grid w-[90%] max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Reporting"
            eyebrowIcon={BarChart3}
            title="Report more than how many people you reached"
            body="Instead of “we delivered 40 presentations to about 1,200 participants,” show funders and partners how participants took part, what they learned, and what they remembered weeks later."
            className="[&_p:first-child]:text-violet-700"
          />
          <Reveal delay={0.1}>
            <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
              {[
                "Grant and funder reporting",
                "Internal program evaluation",
                "Improving your content over time",
              ].map((use) => (
                <li key={use} className="flex items-center gap-2">
                  <ArrowRight className="size-4 text-violet-600" />
                  {use}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal
          delay={0.15}
          className="rounded-3xl border bg-white p-6 shadow-2xl shadow-violet-900/10"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Program report</p>
              <p className="font-semibold">Mental Health Awareness Program</p>
            </div>
            <span className="hidden rounded-full bg-violet-100 px-2.5 py-1 text-xs font-semibold text-violet-700 sm:inline">
              2025–26
            </span>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {reportStats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-violet-50 p-4">
                <p className="text-3xl font-semibold tracking-tight tabular-nums">
                  {s.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
          {/* Keep learning and well-being claims separate */}
          <p className="mt-4 text-xs text-muted-foreground">
            Knowledge checks show what participants learned and retained. They
            measure learning, not mental health outcomes.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Program Delivery & Evaluation"
        eyebrowIcon={Presentation}
        background="from-orange-50 via-white to-white"
        title="Make your impact last beyond the presentation"
        body="Bring interactive elements, participant feedback, and custom follow-up activities into your existing programming. Reinforce learning, extend your reach, and understand what participants take away."
        primaryCta={{ label: "Book a demo", href: "/contact" }}
        secondaryCta={{ label: "See how it works", href: "#journey" }}
        visual={<FollowUpMock />}
      />

      <Pillars />

      {/* One panel per pillar, same pattern as the education page.
          Videos are placeholders borrowed from there. */}
      <FeaturesLibrary
        id="enhance"
        theme="sky"
        pt="pt-0"
        eyebrow="Enhance your existing content"
        eyebrowIcon={Presentation}
        heading={
          <>
            Bring your
            <br />
            presentations to life
          </>
        }
        body="Keep the presentations and materials you've already built. Add live questions, polls, reflections, and short activities so every participant has a way to take part, not just the ones who put their hands up."
        features={[
          "Live questions",
          "Polls",
          "Reflections",
          "Interactive activities",
        ]}
        cta="Book a demo"
        ctaHref="/contact"
        video="/enhance-demo.mp4"
        aspectClassName="aspect-video"
      />
      <FeaturesLibrary
        id="feedback"
        direction="reverse"
        theme="mint"
        eyebrow="Collect feedback and assess learning"
        eyebrowIcon={ClipboardCheck}
        heading={
          <>
            See what participants
            <br />
            take away
          </>
        }
        body="Build feedback questions and short knowledge checks right into your session. See how participants experienced it, what they learned, and which concepts may need reinforcing, without chasing paper forms afterwards."
        features={[
          "Participant feedback",
          "Surveys",
          "Knowledge checks",
          "Response summaries",
        ]}
        cta="Book a demo"
        ctaHref="/contact"
        video="/feedback-demo.mp4"
        aspectClassName="aspect-video"
      />
      <FeaturesLibrary
        id="follow-up"
        theme="peach"
        eyebrow="Extend learning beyond the session"
        eyebrowIcon={Repeat}
        heading={
          <>
            Continue engagement
            <br />
            after you leave
          </>
        }
        body="Turn your content into short, ready-to-run follow-up activities that group leaders can use in the days and weeks after your session. Reinforce key ideas, share new resources, and keep hearing from participants."
        features={[
          "Follow-up activities",
          "Ready-to-run for group leaders",
          "Reflections",
          "Ongoing feedback",
        ]}
        cta="Book a demo"
        ctaHref="/contact"
        media={
          <DeviceScene
            characters={false}
            screens={{
              tablet: <TabletFollowUp />,
              laptop: <LaptopFollowUpResults />,
            }}
            className="mt-[18%] w-full"
          />
        }
      />
      <Journey />
      <Reporting />

      <CallToActionTwo
        heading="Make your next presentation the start, not the end"
        body="Tell us about your program and we'll show you how PatchUp could extend it well beyond each session."
      />
      <FooterSection />
    </>
  )
}
