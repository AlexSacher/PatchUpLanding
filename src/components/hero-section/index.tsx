import { type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { ShinyButton } from '@/components/ui/shiny-button'
import { Highlighter } from '@/components/ui/highlighter'
import { cn } from '@/lib/utils'
import { HeroHeader } from './header'
import DeviceScene from './device-scene'

const defaultTitle = (
    <>
        Better tools for better{' '}
        <Highlighter action="underline" color="#00A2E8" strokeWidth={3} delay={700}>
            <span className="text-primary">mental health support</span>
        </Highlighter>
    </>
)

const defaultSubtitle =
    'PatchUp helps educators and organizations deliver engaging mental health programming, support individuals, and understand the impact of their work.'

export default function HeroSection({
    title = defaultTitle,
    subtitle = defaultSubtitle,
    tagline = 'Small moments. Brighter days.',
    primaryCta = { label: 'Explore PatchUp', href: '#platform' },
    secondaryCta = { label: 'Book a demo', href: '/contact' },
    eyebrow,
    screens,
    titleClassName,
}: {
    /** Extra classes for the h1, e.g. to tune its size for a specific title. */
    titleClassName?: string
    /** Small uppercase label above the title. */
    eyebrow?: ReactNode
    /** Replace the device videos with custom screen content. */
    screens?: { tablet: ReactNode; laptop: ReactNode }
    tagline?: string | null
    title?: ReactNode
    subtitle?: ReactNode
    primaryCta?: { label: string; href: string }
    secondaryCta?: { label: string; href: string } | null
} = {}) {
    return (
        <div className="relative min-h-screen overflow-hidden">
            <HeroHeader />

            <main className="min-h-screen overflow-hidden">
                <section className="relative flex min-h-screen items-center">
                    {/* Background image */}
                    <img
                        src="/hero-bg.png"
                        alt=""
                        aria-hidden
                        className="pointer-events-none absolute inset-0 z-0 size-full object-cover"
                    />
                    {/* <InteractiveGridPattern
                        aria-hidden
                        className="absolute inset-0 z-0 h-full w-full stroke-slate-900/5 [mask-image:linear-gradient(180deg,white_60%,transparent)]"
                    /> */}

                    {/* Soft blue-teal gradient wash */}
                    {/* <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(90%_65%_at_100%_20%,rgba(102,214,234,0.28)_0%,rgba(102,214,234,0.10)_45%,transparent_75%),radial-gradient(70%_55%_at_0%_0%,rgba(0,162,232,0.14)_0%,transparent_70%),linear-gradient(135deg,#F3FBFD_0%,#FFFFFF_70%)]"
                    /> */}
                    <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-6 pt-20 sm:pt-0 sm:py-28 lg:max-w-[1280px] lg:grid-cols-[0.76fr_1.24fr] lg:gap-14 lg:py-32">
                        {/* Left, copy */}
                        <div className="text-center lg:text-left">
                            {eyebrow && (
                                <motion.p
                                    initial={{ opacity: 0, filter: 'blur(12px)', y: 12 }}
                                    animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                                    transition={{ type: 'spring', bounce: 0.3, duration: 1.5 }}
                                    className="mb-4 text-sm font-semibold tracking-wider text-sky-600 uppercase">
                                    {eyebrow}
                                </motion.p>
                            )}
                            {tagline && (
                                <motion.p
                                    initial={{ opacity: 0, filter: 'blur(12px)', y: 12 }}
                                    animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                                    transition={{ type: 'spring', bounce: 0.3, duration: 1.5 }}
                                    className="mb-4 text-sm font-semibold text-[#103D69]">
                                    <span className="mr-1.5 inline-block size-2 rounded-full bg-[#FFCF5C] align-middle" />
                                    {tagline}
                                </motion.p>
                            )}
                            <motion.h1
                                initial={{ opacity: 0, filter: 'blur(12px)', y: 12 }}
                                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                                transition={{ type: 'spring', bounce: 0.3, duration: 1.5 }}
                                className={cn("text-foreground text-balance text-5xl font-bold tracking-tight md:text-6xl", titleClassName)}>
                                {title}
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, filter: 'blur(12px)', y: 12 }}
                                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                                transition={{ type: 'spring', bounce: 0.3, duration: 1.5 }}
                                className="text-muted-foreground mx-auto mt-5 max-w-lg text-pretty text-lg lg:mx-0">
                                {subtitle}
                            </motion.p>


                            <motion.div
                                initial={{ opacity: 0, filter: 'blur(12px)', y: 12 }}
                                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                                transition={{ type: 'spring', bounce: 0.3, duration: 1.5 }}
                                className="mt-7">
                                <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                                    <ShinyButton
                                        href={primaryCta.href}
                                        className="bg-primary border-primary px-8 py-3">
                                        <span className="text-base normal-case tracking-normal text-white">{primaryCta.label}</span>
                                    </ShinyButton>
                                    {secondaryCta && (
                                        <Button
                                            render={<Link to={secondaryCta.href} />}
                                            nativeButton={false}
                                            variant="outline"
                                            size="lg"
                                            className="h-12 rounded-full bg-white/80 px-6 text-base">
                                            {secondaryCta.label}
                                        </Button>
                                    )}
                                </div>
                                {/* <p className="text-muted-foreground mt-3 text-xs">Free for teachers · No student accounts</p> */}
                            </motion.div>
                        </div>

                        <DeviceScene screens={screens} />
                    </div>
                </section>
            </main>
        </div>
    )
}






