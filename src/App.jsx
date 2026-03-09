import React, { useState, useRef, useEffect } from 'react'
import './App.css'
import Hero from './components/pages/Hero'
import AboutSkills from './components/pages/AboutSkills'
import Portfolio from './components/pages/Portfolio'
import ContactPage from './components/pages/ContactPage'

export default function App() {
  const [isDark, setIsDark] = useState(true)
  const containerRef = useRef(null)
  const isScrollingRef = useRef(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleWheel = (e) => {
      if (isScrollingRef.current) {
        e.preventDefault()
        return
      }

      const scrollAmount = window.innerHeight
      const currentScroll = container.scrollTop
      const targetScroll = e.deltaY > 0 
        ? currentScroll + scrollAmount 
        : currentScroll - scrollAmount

      const maxScroll = container.scrollHeight - window.innerHeight
      const finalScroll = Math.max(0, Math.min(targetScroll, maxScroll))

      if (finalScroll === currentScroll) return

      e.preventDefault()
      smoothScrollTo(finalScroll, 200)
    }

    const smoothScrollTo = (target, duration) => {
      isScrollingRef.current = true
      const start = container.scrollTop
      const difference = target - start
      const startTime = performance.now()

      const easeInOutCubic = (t) => {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
      }

      const animate = (currentTime) => {
        const elapsed = currentTime - startTime
        const progress = Math.min(elapsed / duration, 1)
        const easeProgress = easeInOutCubic(progress)

        container.scrollTop = start + difference * easeProgress

        if (progress < 1) {
          requestAnimationFrame(animate)
        } else {
          isScrollingRef.current = false
        }
      }

      requestAnimationFrame(animate)
    }

    container.addEventListener('wheel', handleWheel, { passive: false })
    return () => container.removeEventListener('wheel', handleWheel)
  }, [])

  return (
    <div className={`app ${isDark ? 'dark-mode' : 'light-mode'}`}>
      <button 
        className="theme-toggle"
        onClick={() => setIsDark(!isDark)}
        title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        {isDark ? '☀️ Light' : '🌙 Dark'}
      </button>

      <div className="pages-container" ref={containerRef}>
        <Hero isDark={isDark} />
        <AboutSkills isDark={isDark} />
        <Portfolio isDark={isDark} />
        <ContactPage isDark={isDark} />
      </div>
    </div>
  )
}
