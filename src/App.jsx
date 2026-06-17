import { useState, useEffect, useRef, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import Preloader from './components/Preloader'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import MenuSection from './components/MenuSection'
import Story from './components/Story'
import Experience from './components/Experience'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [loading, setLoading] = useState(true)
  const [cursorVariant, setCursorVariant] = useState('default')
  const mainRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2800)
    return () => clearTimeout(timer)
  }, [])

  const onCursorEnter = useCallback(() => setCursorVariant('hover'), [])
  const onCursorLeave = useCallback(() => setCursorVariant('default'), [])

  return (
    <>
      <CustomCursor variant={cursorVariant} />

      <AnimatePresence mode="wait">
        {loading && <Preloader key="preloader" />}
      </AnimatePresence>

      <div ref={mainRef} className={`main-wrapper ${loading ? 'hidden' : 'visible'}`}>
        <Navbar onHover={onCursorEnter} onLeave={onCursorLeave} />
        <Hero onHover={onCursorEnter} onLeave={onCursorLeave} />
        <Marquee />
        <MenuSection onHover={onCursorEnter} onLeave={onCursorLeave} />
        <Story />
        <Experience />
        <Gallery onHover={onCursorEnter} onLeave={onCursorLeave} />
        <Reviews />
        <Contact onHover={onCursorEnter} onLeave={onCursorLeave} />
        <Footer onHover={onCursorEnter} onLeave={onCursorLeave} />
      </div>
    </>
  )
}

export default App
