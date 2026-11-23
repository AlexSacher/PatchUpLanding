import { Link } from "react-router-dom"
import { ArrowRight, GraduationCap, Presentation } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "./primitives"

const solutions = [
  {
    icon: GraduationCap,
    name: "Education & Student Support",
    body: "For teachers, counsellors, and schools",
    href: "/education",
    icon_bg: "bg-sky-100 text-sky-700",
    hover: "hover:ring-sky-300",
  },
  {
    icon: Presentation,
    name: "Program Delivery & Evaluation",
    body: "For organizations delivering mental health programming",
    href: "/programs",
    icon_bg: "bg-orange-100 text-orange-700",
    hover: "hover:ring-orange-300",
  },
]

export default function HomeFinalCta() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto grid w-[90%] max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="text-center lg:text-left">
          <h2 className="text-4xl font-semibold tracking-tight text-balance md:text-5xl">
            Find the right place to start
          </h2>
          <p className="mx-auto mt-4 max-w-md text-lg text-muted-foreground lg:mx-0">
            Explore how PatchUp fits your work, or talk to us about your
            classroom, school, or program.
          </p>
          <Button
            render={<Link to="/contact" />}
            nativeButton={false}
            size="lg"
            className="mt-8 h-11 rounded-full px-6 text-base"
          >
            Book a conversation
          </Button>
        </Reveal>

        <div className="space-y-4">
          {solutions.map((s, i) => (
            <Reveal key={s.href} delay={0.1 + i * 0.1}>
              <Link
                to={s.href}
                className={
                  "group flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/10 transition-all hover:-translate-y-0.5 hover:shadow-md " +
                  s.hover
                }
              >
                <span
                  className={
                    "flex size-12 shrink-0 items-center justify-center rounded-xl " +
                    s.icon_bg
                  }
                >
                  <s.icon className="size-6" />
                </span>
                <span className="flex-1">
                  <span className="block font-semibold">{s.name}</span>
                  <span className="block text-sm text-muted-foreground">
                    {s.body}
                  </span>
                </span>
                <ArrowRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
