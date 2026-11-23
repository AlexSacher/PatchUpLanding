import { Link } from "react-router-dom"
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Presentation,
} from "lucide-react"
import { Reveal } from "./primitives"

const applications = [
  {
    icon: GraduationCap,
    name: "Education & Student Support",
    body: "Help students build social-emotional skills, check in on how they're doing, and give extra support to those who need it.",
    features: [
      "SEL activities",
      "Check-ins",
      "Targeted support",
      "Documentation",
      "School-wide insights",
    ],
    href: "/education",
    cta: "Explore education",
    panel: "from-sky-50 to-sky-100",
    icon_bg: "bg-primary text-white",
    chip: "bg-white text-sky-800 ring-sky-200",
    button: "bg-primary",
    character: "kid",
  },
  {
    icon: Presentation,
    name: "Program Delivery & Evaluation",
    body: "Make your workshops and presentations more interactive, extend your reach, and better understand the impact of your programming.",
    features: [
      "Interactive presentations",
      "Participant feedback",
      "Follow-up engagement",
      "Learning assessment",
      "Reporting",
    ],
    href: "/programs",
    cta: "Explore programs",
    panel: "from-orange-50 to-amber-100",
    icon_bg: "bg-orange-500 text-white",
    chip: "bg-white text-orange-800 ring-orange-200",
    button: "bg-orange-500",
    character: "teacher",
  },
]

export default function ConnectedPlatform() {
  return (
    <section id="platform" className="scroll-mt-24 pb-12">
      <div className="mx-auto grid w-[90%] max-w-6xl gap-6 lg:grid-cols-2">
        {applications.map((a, i) => (
          <Reveal key={a.name} delay={i * 0.1}>
            <Link
              to={a.href}
              className={
                "group relative flex h-full flex-col rounded-[2rem] bg-gradient-to-b p-8 ring-2 ring-neutral-900 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl " +
                a.panel
              }
            >
              {/* The illustrated kid and teacher from the device hero,
                  hanging off / leaning on the cards. They sit inside the
                  link so they lift with it on hover. */}
              {a.character === "kid" && (
                <img
                  src="/hero-kid-hang.png"
                  alt=""
                  aria-hidden
                  className="pointer-events-none absolute -top-px right-24 w-24 -translate-y-[63%] drop-shadow-lg sm:w-28"
                />
              )}
              {a.character === "teacher" && (
                <img
                  src="/hero-teacher-dark.png"
                  alt=""
                  aria-hidden
                  className="pointer-events-none absolute -right-14 bottom-0 hidden w-24 drop-shadow-xl xl:block"
                />
              )}
              <div className="flex items-start justify-between">
                <span
                  className={
                    "flex size-12 items-center justify-center rounded-2xl shadow-sm " +
                    a.icon_bg
                  }
                >
                  <a.icon className="size-6" />
                </span>
                <span className="flex size-10 items-center justify-center rounded-full bg-white/80 text-foreground/70 ring-1 ring-black/5 transition-all group-hover:bg-white group-hover:text-foreground">
                  <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">
                {a.name}
              </h3>
              <p className="mt-3 flex-1 text-muted-foreground">{a.body}</p>
              <ul className="mt-6 hidden flex-wrap gap-2 sm:flex">
                {a.features.map((f) => (
                  <li
                    key={f}
                    className={
                      "rounded-full px-3 py-1.5 text-sm font-medium ring-1 " +
                      a.chip
                    }
                  >
                    {f}
                  </li>
                ))}
              </ul>
              <span
                className={
                  "mt-8 inline-flex h-11 items-center gap-2 self-start rounded-full px-6 font-semibold text-white shadow-sm transition-all group-hover:gap-3 " +
                  a.button
                }
              >
                {a.cta} <ArrowRight className="size-4" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
