import { Logo } from '@/components/logo'
import { ChevronDown, GraduationCap, Menu, Presentation, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'
import React from 'react'
import { useScroll, useMotionValueEvent } from 'motion/react'
import { cn } from '@/lib/utils'

const solutions = [
    {
        name: 'Education & Student Support',
        description: 'SEL activities, check-ins, targeted support, and school-wide insights',
        href: '/education',
        icon: GraduationCap,
    },
    {
        name: 'Program Delivery & Evaluation',
        description: 'Interactive presentations, feedback, follow-up, and reporting',
        href: '/programs',
        icon: Presentation,
    },
]

const menuItems = [
    { name: 'How it works', href: '/#connected' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
]

const signupUrl = 'https://patchup.ca/register'

export const HeroHeader = () => {
    const [menuState, setMenuState] = React.useState(false)
    const [scrolled, setScrolled] = React.useState(false)
    const { scrollY } = useScroll()
    useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 24))

    return (
        <header>
            <nav
                data-state={menuState && 'active'}
                className={cn(
                    'fixed top-0 z-20 w-full border-b transition-colors duration-300',
                    scrolled || menuState
                        // Solid white on the mobile header, translucent + blurred
                        // from lg up, which is where the desktop nav takes over.
                        ? 'border-border bg-background lg:bg-background/60 lg:backdrop-blur-lg'
                        : 'border-transparent bg-background/0',
                )}>
                <div className="mx-auto max-w-6xl px-6 lg:px-12">
                    <div className="relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">
                        <div className="flex w-full justify-between lg:w-auto">
                            <Link
                                to="/"
                                aria-label="home"
                                className="flex items-center space-x-2">
                                <Logo />
                            </Link>

                            <button
                                onClick={() => setMenuState(!menuState)}
                                aria-label={menuState == true ? 'Close Menu' : 'Open Menu'}
                                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden">
                                <Menu className="in-data-[state=active]:rotate-180 in-data-[state=active]:scale-0 in-data-[state=active]:opacity-0 m-auto size-6 duration-200" />
                                <X className="in-data-[state=active]:rotate-0 in-data-[state=active]:scale-100 in-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200" />
                            </button>
                        </div>

                        <div className="absolute inset-0 m-auto hidden size-fit lg:block">
                            <ul className="flex items-center gap-8 text-sm">
                                <li className="group/solutions relative">
                                    <button
                                        type="button"
                                        className="text-muted-foreground hover:text-accent-foreground group-hover/solutions:text-accent-foreground group-focus-within/solutions:text-accent-foreground flex cursor-pointer items-center gap-1 duration-150">
                                        Solutions
                                        <ChevronDown className="size-3.5 transition-transform duration-200 group-hover/solutions:rotate-180 group-focus-within/solutions:rotate-180" />
                                    </button>
                                    {/* pt bridges the gap so the menu stays open while the pointer moves down */}
                                    <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition-all duration-150 group-hover/solutions:visible group-hover/solutions:opacity-100 group-focus-within/solutions:visible group-focus-within/solutions:opacity-100">
                                        <div className="bg-background w-96 rounded-2xl border p-2 shadow-xl shadow-zinc-900/10">
                                            {solutions.map((item) => (
                                                <Link
                                                    key={item.href}
                                                    to={item.href}
                                                    className="hover:bg-muted flex items-start gap-3 rounded-xl p-3 duration-150">
                                                    <span className="bg-primary/10 text-primary mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg">
                                                        <item.icon className="size-4" />
                                                    </span>
                                                    <span>
                                                        <span className="text-foreground block font-medium">{item.name}</span>
                                                        <span className="text-muted-foreground block text-xs">{item.description}</span>
                                                    </span>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </li>
                                {menuItems.map((item, index) => (
                                    <li key={index}>
                                        <Link
                                            to={item.href}
                                            className="text-muted-foreground hover:text-accent-foreground block duration-150">
                                            <span>{item.name}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-background in-data-[state=active]:block lg:in-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border p-6 shadow-2xl shadow-zinc-300/20 md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none">
                            <div className="lg:hidden">
                                <p className="text-muted-foreground/70 mb-3 text-xs font-semibold uppercase tracking-wide">Solutions</p>
                                <ul className="mb-6 space-y-4 text-base">
                                    {solutions.map((item) => (
                                        <li key={item.href}>
                                            <Link
                                                to={item.href}
                                                onClick={() => setMenuState(false)}
                                                className="text-foreground hover:text-primary flex items-center gap-2 duration-150">
                                                <item.icon className="text-primary size-4" />
                                                <span>{item.name}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                                <ul className="space-y-6 text-base">
                                    {menuItems.map((item, index) => (
                                        <li key={index}>
                                            <Link
                                                to={item.href}
                                                onClick={() => setMenuState(false)}
                                                className="text-muted-foreground hover:text-accent-foreground block duration-150">
                                                <span>{item.name}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit">
                                <Button
                                    render={<Link to="/contact" />}
                                    nativeButton={false}
                                    variant="outline"
                                    size="sm">
                                    <span>Book a demo</span>
                                </Button>
                                <Button
                                    render={<a href={signupUrl} />}
                                    nativeButton={false}
                                    size="sm">
                                    <span>Get started free</span>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}
