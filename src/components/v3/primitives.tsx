import type { ComponentType, ReactNode } from "react"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

const viewport = { once: true, margin: "-80px" as const }

/** Blur-and-rise entrance used across the site, triggered on scroll. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(12px)", y: 12 }}
      whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      viewport={viewport}
      transition={{ type: "spring", bounce: 0.3, duration: 1.5, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function Eyebrow({
  icon: Icon,
  children,
  className,
}: {
  icon?: ComponentType<{ className?: string }>
  children: ReactNode
  className?: string
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-2 text-sm font-semibold text-sky-600",
        className
      )}
    >
      {Icon && <Icon className="size-4" />}
      {children}
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  eyebrowIcon,
  title,
  body,
  align = "center",
  className,
}: {
  eyebrow?: string
  eyebrowIcon?: ComponentType<{ className?: string }>
  title: ReactNode
  body?: ReactNode
  align?: "center" | "left"
  className?: string
}) {
  const center = align === "center"
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        center && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <Eyebrow icon={eyebrowIcon} className={cn(center && "justify-center")}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2 className="mt-4 text-4xl font-semibold tracking-tight text-balance text-foreground md:text-5xl">
        {title}
      </h2>
      {body && (
        <p className="mt-5 text-lg text-pretty text-muted-foreground">{body}</p>
      )}
    </Reveal>
  )
}

/** Rounded full-bleed panel matching the existing feature sections. */
export function Panel({
  children,
  className,
  id,
}: {
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <section id={id} className="scroll-mt-24 py-6">
      <div className="mx-auto w-[90%] max-w-[1600px]">
        <div
          className={cn(
            "relative overflow-hidden rounded-[2.5rem] px-6 py-14 sm:py-16",
            className
          )}
        >
          <div className="relative z-10 mx-auto max-w-6xl">{children}</div>
        </div>
      </div>
    </section>
  )
}
