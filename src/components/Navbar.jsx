import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ onHover, onLeave }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
      
      // Active section detection
      const sections = navItems.map(item => item.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 200) {
          setActiveSection(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) {
      const offset = 80
      window.scrollTo({ top: el.offsetTop - offset, behavior: 'smooth' })
    }
    setMobileOpen(false)
  }

  return (
    <>
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          <a
            className="nav-logo"
            href="#home"
            onClick={(e) => { e.preventDefault(); scrollTo('#home') }}
            onMouseEnter={onHover}
            onMouseLeave={onLeave}
          >
            NOIR
          </a>

          <div className="nav-links">
            {navItems.map(item => (
              <a
                key={item.href}
                className={`nav-link ${activeSection === item.href.slice(1) ? 'active' : ''}`}
                href={item.href}
                onClick={(e) => { e.preventDefault(); scrollTo(item.href) }}
                onMouseEnter={onHover}
                onMouseLeave={onLeave}
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            className="nav-reserve"
            href="#contact"
            onClick={(e) => { e.preventDefault(); scrollTo('#contact') }}
            onMouseEnter={onHover}
            onMouseLeave={onLeave}
          >
            Reserve
          </a>

          <button
            className={`nav-hamburger ${mobileOpen ? 'active' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-nav"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            {navItems.map((item, i) => (
              <motion.a
                key={item.href}
                className="mobile-nav-link"
                href={item.href}
                onClick={(e) => { e.preventDefault(); scrollTo(item.href) }}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="mobile-nav-num">0{i + 1}</span>
                {item.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
