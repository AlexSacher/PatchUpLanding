import { useEffect } from "react"
import { Navigate, Routes, Route, useLocation } from "react-router-dom"
import HomeIntro from "@/components/v3/home-intro"
import ConnectedPlatform from "@/components/v3/connected-platform"
import Capabilities from "@/components/v3/capabilities"
import ConnectedApproach from "@/components/v3/connected-approach"
import HomeFinalCta from "@/components/v3/home-final-cta"
import FooterSection from "@/components/footer"
import ContactPage from "@/pages/contact-page"
import NotFoundPage from "@/pages/not-found-page"
import BlogIndexPage from "@/pages/blog-index-page"
import BlogPostPage from "@/pages/blog-post-page"
import EducationPage from "@/pages/education-page"
import ProgramsPage from "@/pages/programs-page"

function Home() {
  return (
    <>
      <HomeIntro>
        <ConnectedPlatform />
      </HomeIntro>
      <Capabilities />
      <ConnectedApproach />
      <HomeFinalCta />
      <FooterSection />
    </>
  )
}

function ScrollToTop() {
  const { hash, pathname } = useLocation()

  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => {
        document.querySelector(hash)?.scrollIntoView()
      })
      return
    }

    window.scrollTo(0, 0)
  }, [hash, pathname])

  return null
}

export function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/education" element={<EducationPage />} />
        <Route path="/programs" element={<ProgramsPage />} />
        <Route path="/classrooms" element={<Navigate to="/education" replace />} />
        <Route path="/schools" element={<Navigate to="/education#schools" replace />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/blog" element={<BlogIndexPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}

export default App
