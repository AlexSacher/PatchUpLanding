import type { ComponentType, ReactNode } from "react"
import { motion } from "motion/react"
import { Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedGroup } from "@/components/motion-primitives/animated-group"
import { cn } from "@/lib/utils"

const inViewTransition = {
  item: {
    hidden: { opacity: 0, filter: "blur(12px)", y: 12 },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: { type: "spring" as const, bounce: 0.3, duration: 1.5 },
    },
  },
}
const viewport = { once: true, margin: "-80px" as const }

const themes = {
  sky: {
    panel: "from-sky-50 to-sky-100/70",
    eyebrow: "text-sky-600",
    env: "/env-sky.png",
    envClass: "",
    button: "bg-primary text-primary-foreground hover:bg-primary/90",
    chip: "bg-white/80 text-sky-800 ring-sky-200",
  },
  peach: {
    panel: "from-orange-50 to-amber-100/70",
    eyebrow: "text-orange-600",
    env: "/env-peach.png",
    envClass: "",
    button: "bg-orange-500 text-white hover:bg-orange-600",
    chip: "bg-white/80 text-orange-800 ring-orange-200",
  },
  mint: {
    panel: "from-green-50 to-green-100/70",
    eyebrow: "text-green-700",
    env: "/env-mint.png",
    envClass: "opacity-80",
    button: "bg-green-700 text-white hover:bg-green-700",
    chip: "bg-white/80 text-green-800 ring-green-200",
  },
} as const

export default function FeaturesLibrary({
  id,
  direction = "default",
  theme = "sky",
  eyebrow = "Social-emotional learning",
  eyebrowIcon: EyebrowIcon = Sparkles,
  heading = (
    <>
      Skills for understanding
      <br />
      themselves and others
    </>
  ),
  body = "Lessons, activities, and check-ins that help students name what they feel, build empathy, and learn to manage big emotions, woven into your day, not added on top.",
  cta = "Get started free",
  ctaHref = "https://patchup.ca/register",
  features,
  video,
  videoClassName,
  aspectClassName = "aspect-[4.3/3]",
  pt = "pt-10",
  media,
}: {
  id?: string
  direction?: "default" | "reverse"
  theme?: keyof typeof themes
  eyebrow?: string
  eyebrowIcon?: ComponentType<{ className?: string }>
  heading?: ReactNode
  body?: string
  cta?: string
  ctaHref?: string
  features?: string[]
  video?: string
  videoClassName?: string
  aspectClassName?: string
  pt?: string
  /** Custom visual in place of the default tablet + video mockup. */
  media?: ReactNode
}) {
  const reverse = direction === "reverse"
  const t = themes[theme]

  return (
    <section id={id} className={cn("scroll-mt-24", pt)}>
      <div className="mx-auto w-[90%] max-w-[1600px]">
        {/* Tabs */}
        {/* <motion.div
                    initial={{ opacity: 0, filter: 'blur(12px)', y: 12 }}
                    whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                    viewport={viewport}
                    transition={{ type: 'spring', bounce: 0.3, duration: 1.5 }}
                    className="flex justify-center">
                    <div
                        role="tablist"
                        className="bg-primary inline-flex flex-wrap items-center justify-center gap-1 rounded-full p-1.5 text-sm font-medium shadow-sm">
                        {tabs.map((tab, index) => {
                            const Icon = tab.icon
                            const isActive = index === active
                            return (
                                <button
                                    key={tab.name}
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActive(index)}
                                    className={cn(
                                        'flex items-center gap-2 rounded-full px-4 py-2 transition-colors',
                                        isActive
                                            ? 'bg-background text-primary shadow-sm'
                                            : 'text-primary-foreground/80 hover:text-primary-foreground'
                                    )}>
                                    <Icon className="size-4" />
                                    <span>{tab.name}</span>
                                </button>
                            )
                        })}
                        <span className="text-primary-foreground/70 px-3 py-2">+12 more</span>
                    </div>
                </motion.div> */}

        {/* Content panel */}
        <div
          className={cn(
            "relative flex min-h-[90vh] items-center overflow-hidden rounded-[2.5rem] bg-gradient-to-b pt-10 pb-24 sm:pt-12 sm:pb-36",
            t.panel
          )}
        >
          <img
            src={t.env}
            alt=""
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-x-0 bottom-0 h-96 w-full object-cover object-bottom",
              t.envClass
            )}
          />
          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col px-6 lg:grid lg:grid-cols-2 lg:items-center lg:gap-x-16">
            {/* Eyebrow + heading (first on mobile) */}
            <AnimatedGroup
              variants={{
                container: {
                  visible: {
                    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
                  },
                },
                ...inViewTransition,
              }}
              viewport={viewport}
              className={cn(
                "order-1 lg:row-start-1 lg:self-end",
                reverse ? "lg:col-start-1" : "lg:col-start-2"
              )}
            >
              <p
                className={cn(
                  "flex items-center gap-2 text-sm font-semibold",
                  t.eyebrow
                )}
              >
                <EyebrowIcon className="size-4" />
                {eyebrow}
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-balance text-foreground md:text-5xl">
                {heading}
              </h2>
            </AnimatedGroup>

            {/* Plain tablet mockup */}
            <motion.div
              initial={{ opacity: 0, filter: "blur(12px)", y: 12 }}
              whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              viewport={viewport}
              transition={{
                type: "spring",
                bounce: 0.3,
                duration: 1.5,
                delay: 0.34,
              }}
              className={cn(
                "order-2 my-8 lg:my-0 lg:row-span-2 lg:row-start-1 lg:self-center",
                reverse ? "lg:col-start-2" : "lg:col-start-1"
              )}
            >
              {media ?? (
              <div className="rounded-[1.25rem] bg-neutral-900 p-1.5 shadow-2xl ring-1 shadow-black/10 ring-black/5 lg:rounded-[2rem] lg:p-3">
                <div className={cn("relative overflow-hidden rounded-[0.85rem] bg-muted lg:rounded-[1.25rem]", aspectClassName)}>
                  {video ? (
                    <video
                      className={cn(
                        "absolute inset-0 size-full object-cover",
                        videoClassName
                      )}
                      src={video}
                      autoPlay
                      loop
                      muted
                      playsInline

                    />
                  ) : (
                    /* front camera */
                    <span className="absolute top-3 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-neutral-700/60" />
                  )}
                </div>
              </div>
              )}
            </motion.div>

            {/* Body + CTA */}
            <AnimatedGroup
              variants={{
                container: {
                  visible: {
                    transition: { staggerChildren: 0.12, delayChildren: 0.46 },
                  },
                },
                ...inViewTransition,
              }}
              viewport={viewport}
              className={cn(
                "order-3 lg:row-start-2 lg:self-start",
                reverse ? "lg:col-start-1" : "lg:col-start-2"
              )}
            >
              <p className="text-lg text-muted-foreground lg:mt-5">{body}</p>
              {features && (
                <ul className="mt-6 hidden flex-wrap gap-2 sm:flex">
                  {features.map((f) => (
                    <li
                      key={f}
                      className={cn(
                        "rounded-full px-3 py-1.5 text-sm font-medium ring-1",
                        t.chip
                      )}
                    >
                      {f}
                    </li>
                  ))}
                </ul>
              )}
              <Button
                render={<a href={ctaHref} />}
                nativeButton={false}
                size="lg"
                className={cn("mt-8", t.button)}
              >
                <span>{cta}</span>
              </Button>
            </AnimatedGroup>
          </div>
        </div>
      </div>
    </section>
  )
}
