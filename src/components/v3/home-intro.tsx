import type { ReactNode } from "react"
import { motion } from "motion/react"
import { HeroHeader } from "@/components/hero-section/header"

const enter = {
  initial: { opacity: 0, filter: "blur(12px)", y: 12 },
  animate: { opacity: 1, filter: "blur(0px)", y: 0 },
  transition: { type: "spring" as const, bounce: 0.3, duration: 1.5 },
}

/**
 * Homepage opener: a short, centred statement that leads straight into the
 * two solution cards (passed as children), all on the same hero backdrop so
 * the first screen reads as one piece.
 *
 * Vertical spacing scales with viewport height so the cards stay in view on
 * short laptop screens, not just tall monitors.
 */
export default function HomeIntro({ children }: { children?: ReactNode }) {
  return (
    <div className="relative overflow-hidden">
      {/* Same soft bokeh backdrop as the other heroes, fading to white */}
      <img
        src="/hero-bg.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[85%] w-full object-cover [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
      />
      <HeroHeader />
      <section className="relative mx-auto max-w-3xl px-6 pt-[clamp(6.5rem,15vh,10rem)] pb-[clamp(4.5rem,9vh,6rem)] text-center">
        <motion.p
          {...enter}
          className="text-sm font-semibold tracking-wider text-sky-600 uppercase"
        >
          Mental health &amp; well-being
        </motion.p>
        <motion.h1
          {...enter}
          className="mt-3 text-[clamp(2.5rem,min(6.5vh,10vw),3.75rem)] leading-[1.05] font-bold tracking-tight text-balance text-foreground"
        >
          See the impact of the work you do.
        </motion.h1>
        <motion.p
          {...enter}
          className="mx-auto mt-4 max-w-2xl text-lg text-pretty text-muted-foreground"
        >
          PatchUp connects program delivery, everyday support, and feedback to
          help educators and organizations understand the difference they're
          making.
        </motion.p>
      </section>
      <div className="relative">{children}</div>
    </div>
  )
}
