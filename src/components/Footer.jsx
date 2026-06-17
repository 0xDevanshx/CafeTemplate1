import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const footerLinks = {
  explore: [
    { label: 'Home', href: '#home' },
    { label: 'Menu', href: '#menu' },
    { label: 'Our Story', href: '#story' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
  ],
  menu: [
    { label: 'Espresso Blends', href: '#menu' },
    { label: 'Cold Press', href: '#menu' },
    { label: 'Pour Over', href: '#menu' },
    { label: 'Desserts', href: '#menu' },
    { label: 'Seasonal Specials', href: '#menu' },
  ],
  info: [
    { label: '23 Shadow Lane', href: '#contact' },
    { label: 'District 7, New York', href: '#contact' },
    { label: '+1 (212) 555-0199', href: 'tel:+12125550199' },
    { label: 'hello@noircafe.com', href: 'mailto:hello@noircafe.com' },
  ],
}

export default function Footer({ onHover, onLeave }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  const scrollTo = (href) => {
    if (href.startsWith('#')) {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="footer" ref={ref}>
      <div className="section-inner">
        <motion.div
          className="footer-grid"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Brand Column */}
          <div className="footer-brand">
            <h3 className="footer-logo">NOIR</h3>
            <p className="footer-text">
              Where shadows meet aroma. Crafting the darkest, richest coffee experiences 
              since 2018. Every bean has a story.
            </p>
            <div className="footer-socials">
              <a href="#" className="footer-social" onMouseEnter={onHover} onMouseLeave={onLeave}>Instagram</a>
              <a href="#" className="footer-social" onMouseEnter={onHover} onMouseLeave={onLeave}>Twitter</a>
              <a href="#" className="footer-social" onMouseEnter={onHover} onMouseLeave={onLeave}>TikTok</a>
              <a href="#" className="footer-social" onMouseEnter={onHover} onMouseLeave={onLeave}>LinkedIn</a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="footer-heading">Explore</h4>
            <div className="footer-links">
              {footerLinks.explore.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  className="footer-link"
                  onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}
                  onMouseEnter={onHover}
                  onMouseLeave={onLeave}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Menu */}
          <div>
            <h4 className="footer-heading">Our Menu</h4>
            <div className="footer-links">
              {footerLinks.menu.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  className="footer-link"
                  onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}
                  onMouseEnter={onHover}
                  onMouseLeave={onLeave}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Visit */}
          <div>
            <h4 className="footer-heading">Visit Us</h4>
            <div className="footer-links">
              {footerLinks.info.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  className="footer-link"
                  onMouseEnter={onHover}
                  onMouseLeave={onLeave}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="footer-bottom">
          <p className="footer-copyright">© 2026 NOIR. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#" className="footer-social" onMouseEnter={onHover} onMouseLeave={onLeave}>Privacy</a>
            <a href="#" className="footer-social" onMouseEnter={onHover} onMouseLeave={onLeave}>Terms</a>
            <a href="#" className="footer-social" onMouseEnter={onHover} onMouseLeave={onLeave}>Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
