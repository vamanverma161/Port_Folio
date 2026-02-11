import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PageTransition from './components/PageTransition'
import Home from './pages/Home'
import SEO from './pages/SEO'
import WebDesigning from './pages/WebDesigning'
import PerformanceMarketing from './pages/PerformanceMarketing'
import SMM from './pages/SMM'
import Blogs from './pages/Blogs'
import Contact from './pages/Contact'
import Store from './pages/Store'

function App() {
  const location = useLocation()

  // Initialize Lenis smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.5,
      smoothWheel: true,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/seo" element={<PageTransition><SEO /></PageTransition>} />
            <Route path="/web-designing" element={<PageTransition><WebDesigning /></PageTransition>} />
            <Route path="/performance-marketing" element={<PageTransition><PerformanceMarketing /></PageTransition>} />
            <Route path="/smm" element={<PageTransition><SMM /></PageTransition>} />
            <Route path="/blogs" element={<PageTransition><Blogs /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
            <Route path="/store" element={<PageTransition><Store /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}

export default App
