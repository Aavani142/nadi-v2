import { lazy, Suspense, useEffect, useLayoutEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ViewCursor from './components/motion/ViewCursor.jsx'
import Home from './pages/Home.jsx'
const SDGs = lazy(() => import('./pages/SDGs.jsx'))
const Work = lazy(() => import('./pages/Work.jsx'))
const Project = lazy(() => import('./pages/Project.jsx'))
const Network = lazy(() => import('./pages/Network.jsx'))
const Research = lazy(() => import('./pages/Research.jsx'))
const Stories = lazy(() => import('./pages/Stories.jsx'))
const Gallery = lazy(() => import('./pages/Gallery.jsx'))
const Team = lazy(() => import('./pages/Team.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Donate = lazy(() => import('./pages/Donate.jsx'))
// staff-only, not linked from the site: loads on its own, without the site's navigation or scrolling
const AdminApp = lazy(() => import('./admin/AdminApp.jsx'))
import { ScrollTrigger } from './lib/gsap.js'
import SmoothScroll from './lib/SmoothScroll.jsx'
import { IntroContext } from './lib/intro.js'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useLayoutEffect(() => { if (!hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' }) }, [pathname, hash])
  // new page = new layout: re-measure every scroll animation once it has rendered
  useEffect(() => { const id = requestAnimationFrame(() => ScrollTrigger.refresh()); return () => cancelAnimationFrame(id) }, [pathname])
  return null
}

/** Pages load on demand: once the new page has actually rendered, start it at the top (the short
 *  loading placeholder would otherwise leave the browser anchored at the footer). */
function TopOnReady() {
  const { pathname, hash } = useLocation()
  useLayoutEffect(() => { if (!hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' }) }, [pathname, hash])
  return null
}

// Internal pages are not built in this phase. When one is ready, add its <Route> below and set
// `page: true` on its entry in data/nadi.js → nav; navigation then links to it automatically.

export default function App() {
  const { pathname } = useLocation()
  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    return <Suspense fallback={<div className="min-h-[100svh] bg-[#F7F5EF]" />}><AdminApp /></Suspense>
  }
  // no loading screen: the page is shown straight away
  return (
    <IntroContext.Provider value={true}>
      <SmoothScroll paused={false} />
      <ScrollToTop />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-ivory">Skip to content</a>
      <Navbar />
      {/* inner pages load on demand; the homepage ships alone */}
      <Suspense fallback={<div className="min-h-[100svh] bg-[#183D31]" />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/sdgs" element={<SDGs />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<Project />} />
        <Route path="/network" element={<Network />} />
        <Route path="/research" element={<Research />} />
        <Route path="/stories" element={<Stories />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/team" element={<Team />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <TopOnReady />
      </Suspense>
      <Footer />
      <ViewCursor />
    </IntroContext.Provider>
  )
}
