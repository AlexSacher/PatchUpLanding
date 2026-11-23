import { Link } from "react-router-dom"
import {
  Activity,
  ArrowRight,
  GraduationCap,
  Presentation,
  Eye,
  HeartHandshake,
  LayoutDashboard,
  MessagesSquare,
  School,
  Target,
} from "lucide-react"
import HeroSection from "@/components/hero-section"
import DeviceScene from "@/components/hero-section/device-scene"
import { LaptopDashboard, TabletCheckin } from "@/components/v3/hero-screens"
import { Highlighter } from "@/components/ui/highlighter"
import FeaturesLibrary from "@/components/features-library"
import CallToActionTwo from "@/components/call-to-action-2"
import FooterSection from "@/components/footer"
import { Reveal, SectionHeading } from "@/components/v3/primitives"

const pillars = [
  {
    icon: Target,
    title: "Implementation",
    body: "Give staff practical tools they'll actually use, without adding another initiative to their plate.",
  },
  {
    icon: Activity,
    title: "Participation",
    body: "See which schools and classrooms are using well-being programming, and how often.",
  },
  {
    icon: MessagesSquare,
    title: "Student experience",
    body: "Hear directly from students through check-ins and feedback, not just from the adults around them.",
  },
  {
    icon: Eye,
    title: "Initiative evaluation",
    body: "Bring participation and feedback together across initiatives to inform planning and decisions.",
  },
]

const schools = [
  { name: "Riverside Middle", use: 92 },
  { name: "Lakeview Elementary", use: 81 },
  { name: "Oak Park School", use: 64 },
  { name: "Northgate Secondary", use: 47 },
]

function DivisionMock() {
  return (
    <div className="rounded-3xl border bg-white p-5 shadow-2xl shadow-violet-900/10">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 font-semibold">
          <LayoutDashboard className="size-4 text-violet-600" />
          Division overview
        </p>
        <span className="text-xs text-muted-foreground">This term</span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {[
          ["Schools active", "12"],
          ["Check-ins", "18.4k"],
          ["Feedback items", "2,310"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-violet-50 p-3">
            <p className="text-xl font-semibold tabular-nums">{value}</p>
            <p className="text-xs text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>
      <p className="mt-5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
        Classrooms using PatchUp weekly
      </p>
      <ul className="mt-3 space-y-3 text-sm">
        {schools.map((s) => (
          <li key={s.name}>
            <div className="flex justify-between">
              <span>{s.name}</span>
              <span className="tabular-nums text-muted-foreground">
                {s.use}%
              </span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-violet-100">
              <div
                className="h-full rounded-full bg-violet-500"
                style={{ width: `${s.use}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

const ways = [
  {
    icon: GraduationCap,
    title: "Classrooms",
    body: "Ready-to-run SEL lessons, quick check-ins, and activities that fit naturally into the school day.",
    href: "#classrooms",
    cta: "Explore classroom tools",
    tint: "bg-primary text-white",
    link: "text-sky-700",
    card: "from-sky-50 to-sky-100/80 ring-sky-200 hover:ring-sky-300",
  },
  {
    icon: HeartHandshake,
    title: "Student support",
    body: "Check-ins, targeted activities, and notes for working with individual students or small groups over time.",
    href: "#support",
    cta: "Explore student support",
    tint: "bg-green-600 text-white",
    link: "text-green-700",
    card: "from-green-50 to-emerald-100/70 ring-green-200 hover:ring-green-300",
  },
  {
    icon: Presentation,
    title: "Presentations & workshops",
    body: "Add interactive questions, activities, and feedback to the presentations and workshops you deliver.",
    href: "#programs",
    cta: "Explore presentation tools",
    tint: "bg-orange-500 text-white",
    link: "text-orange-700",
    card: "from-orange-50 to-amber-100/70 ring-orange-200 hover:ring-orange-300",
  },
]

function ExploreWays() {
  return (
    <section className="py-16">
      <div className="mx-auto w-[90%] max-w-6xl">
        <SectionHeading title="Explore how PatchUp supports your work" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {ways.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.08}>
              <Link
                to={w.href}
                className={
                  "group flex h-full flex-col rounded-3xl bg-gradient-to-b p-7 shadow-sm ring-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-900/10 " +
                  w.card
                }
              >
                <span
                  className={
                    "flex size-11 items-center justify-center rounded-2xl shadow-sm " +
                    w.tint
                  }
                >
                  <w.icon className="size-5" />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{w.title}</h3>
                <p className="mt-2 flex-1 text-muted-foreground">{w.body}</p>
                <span
                  className={
                    "mt-6 inline-flex items-center gap-1 text-sm font-semibold transition-all group-hover:gap-2 " +
                    w.link
                  }
                >
                  {w.cta} <ArrowRight className="size-4" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Education & Student Support: the teacher offering, plus targeted support
 *  for counsellors and school-wide insights for leaders. */
export default function EducationPage() {
  return (
    <>
      <HeroSection
        tagline={null}
        // Sized so "student well-being" fits the column: three even lines.
        titleClassName="lg:text-[clamp(2.25rem,3.9vw,3rem)]"
        title={
          <>
            One{" "}
            <Highlighter
              action="underline"
              color="#00A2E8"
              strokeWidth={3}
              delay={700}
            >
              <span className="text-primary">connected</span>
            </Highlighter>{" "}
            <span className="whitespace-nowrap">platform for</span>{" "}
            <span className="lg:whitespace-nowrap">student well-being</span>
          </>
        }
        subtitle="From  activities to targeted student supports and school-wide initiatives, PatchUp helps educators engage students, gather feedback, and better understand program impact."
        primaryCta={{
          label: "Get started free",
          href: "https://patchup.ca/register",
        }}
        secondaryCta={{ label: "Book a demo", href: "/contact" }}
      />

      <ExploreWays />

      <FeaturesLibrary
        id="classrooms"
        theme="sky"
        eyebrow="For teachers"
        eyebrowIcon={GraduationCap}
        heading={
          <>
            Everyday
            <br />
            classroom SEL
          </>
        }
        body="Make student well-being part of the school day. Run a ready-made lesson, check in with the whole class in seconds, or use a quick regulation activity when the room needs a reset, with no prep required."
        features={[
          "Ready-to-use lessons",
          "Check-ins",
          "SEL activities",
          "Regulation tools",
        ]}
        video="/lesson5.mp4"
        aspectClassName="aspect-[4.3/3]"
        videoClassName="scale-100"
        pt="pt-0"
      />
      <FeaturesLibrary
        id="support"
        direction="reverse"
        theme="mint"
        eyebrow="For counsellors & support teams"
        eyebrowIcon={HeartHandshake}
        heading={
          <>
            Targeted
            <br />
            student support
          </>
        }
        body="Work one-on-one or with small groups. Check in with individual students, build toolkits of strategies that work for them, and keep notes as you go, so you can see how each student is progressing over time."
        features={[
          "Individual check-ins",
          "Personalized toolkits",
          "Documentation",
          "Progress",
        ]}
        cta="Book a demo"
        ctaHref="/contact"
        media={
          // Animated check-in + dashboard (formerly the homepage hero),
          // without the illustrated characters.
          <DeviceScene
            characters={false}
            screens={{
              tablet: <TabletCheckin />,
              laptop: <LaptopDashboard teacherGap={false} />,
            }}
            className="mt-[18%] w-full"
          />
        }
      />
      <FeaturesLibrary
        id="programs"
        theme="peach"
        eyebrow="For presentations & workshops"
        eyebrowIcon={Presentation}
        heading={
          <>
            Program
            <br />
            delivery
          </>
        }
        body="Bring your presentations and workshops to life with interactive questions and activities. Gather participant feedback, follow up after the session, and assess what students learned."
        features={[
          "Interactive presentations",
          "Feedback",
          "Follow-ups",
          "Assessment",
        ]}
        cta="Explore program tools"
        ctaHref="/programs"
        video="/laptop-lesson.mp4"
        aspectClassName="aspect-[4.4/3]"
      />

      {/* School-wide insights */}
      <section id="schools" className="scroll-mt-24 py-20">
        <div className="mx-auto w-[90%] max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <SectionHeading
              align="left"
              eyebrow="For school & division leaders"
              eyebrowIcon={School}
              title="School-wide insight into student well-being"
              body="The same check-ins and activities your staff use every day roll up into a picture you can plan around."
              className="[&_p:first-child]:text-violet-700"
            />
            <Reveal delay={0.15}>
              <DivisionMock />
            </Reveal>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <Reveal
                key={p.title}
                delay={i * 0.08}
                className="rounded-3xl border bg-white p-6"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                  <p.icon className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CallToActionTwo />
      <FooterSection />
    </>
  )
}
