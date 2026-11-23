import type { ComponentType, ReactNode } from "react"
import { Link } from "react-router-dom"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { HeroHeader } from "@/components/hero-section/header"
import { Eyebrow } from "./primitives"

const enter = {
  initial: { opacity: 0, filter: "blur(12px)", y: 12 },
  animate: { opacity: 1, filter: "blur(0px)", y: 0 },
  transition: { type: "spring" as const, bounce: 0.3, duration: 1.5 },
}

/** Lighter hero for solution landing pages: copy on the left, a mock on the right. */
export default function PageHero({
  eyebrow,
  eyebrowIcon,
  title,
  body,
  primaryCta,
  secondaryCta,
  visual,
  background = "from-sky-50 via-white to-white",
}: {
  eyebrow?: ReactNode
  eyebrowIcon?: ComponentType<{ className?: string }>
  title: ReactNode
  body: ReactNode
  primaryCta: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
  visual: ReactNode
  background?: string
}) {
  return (
    <div className={"relative overflow-hidden bg-gradient-to-b " + background}>
      <HeroHeader />
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-32 pb-16 lg:grid-cols-2 lg:pt-40 lg:pb-24">
        <div className="text-center lg:text-left">
          {eyebrow && (
            <motion.div {...enter} className="mb-4">
              <Eyebrow icon={eyebrowIcon} className="justify-center lg:justify-start">
                {eyebrow}
              </Eyebrow>
            </motion.div>
          )}
          <motion.h1
            {...enter}
            className="text-5xl font-bold tracking-tight text-balance text-foreground md:text-6xl"
          >
            {title}
          </motion.h1>
          <motion.p
            {...enter}
            className="mx-auto mt-5 max-w-lg text-lg text-pretty text-muted-foreground lg:mx-0"
          >
            {body}
          </motion.p>
          <motion.div
            {...enter}
            className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start"
          >
            <Button
              render={<Link to={primaryCta.href} />}
              nativeButton={false}
              size="lg"
              className="h-11 rounded-full px-6 text-base"
            >
              {primaryCta.label}
            </Button>
            {secondaryCta && (
              <Button
                render={<Link to={secondaryCta.href} />}
                nativeButton={false}
                variant="outline"
                size="lg"
                className="h-11 rounded-full px-6 text-base"
              >
                {secondaryCta.label}
              </Button>
            )}
          </motion.div>
        </div>
        <motion.div {...enter} transition={{ ...enter.transition, delay: 0.2 }}>
          {visual}
        </motion.div>
      </section>
    </div>
  )
}
