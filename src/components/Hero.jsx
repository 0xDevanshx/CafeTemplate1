import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'

export default function Hero({ onHover, onLeave }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.3])
  const imgOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 150])

  return (
    <section className="hero" id="home" ref={ref}>
      <motion.div className="hero-left" style={{ y: textY }}>
        <motion.p
          className="hero-overline"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Est. 2018 — Artisan Roasters
        </motion.p>

        <h1 className="hero-title">
          {['The', 'Art', 'of'].map((word, i) => (
            <motion.span
              key={i}
              style={{ display: 'inline-block', marginRight: '0.3em' }}
              initial={{ y: 120, opacity: 0, rotateX: -40 }}
              animate={isInView ? { y: 0, opacity: 1, rotateX: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              {word}
            </motion.span>
          ))}
          <br />
          <motion.span
            className="gold"
            style={{ display: 'inline-block', marginRight: '0.3em' }}
            initial={{ y: 120, opacity: 0, rotateX: -40 }}
            animate={isInView ? { y: 0, opacity: 1, rotateX: 0 } : {}}
            transition={{ delay: 0.7, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            Dark
          </motion.span>
          <motion.span
            className="italic"
            style={{ display: 'inline-block' }}
            initial={{ y: 120, opacity: 0, rotateX: -40 }}
            animate={isInView ? { y: 0, opacity: 1, rotateX: 0 } : {}}
            transition={{ delay: 0.8, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            Roast
          </motion.span>
        </h1>

        <motion.p
          className="hero-desc"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Where shadows meet aroma. Single-origin beans, roasted to perfection in the heart of the city. A coffee experience unlike any other.
        </motion.p>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <a href="#menu" className="hero-btn" onMouseEnter={onHover} onMouseLeave={onLeave}
            onClick={(e) => { e.preventDefault(); document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>
            Explore Menu
          </a>
          <a href="#story" className="hero-btn-outline" onMouseEnter={onHover} onMouseLeave={onLeave}
            onClick={(e) => { e.preventDefault(); document.querySelector('#story')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>
            Our Story
          </a>
        </motion.div>

        <motion.div
          className="hero-counter"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <div className="hero-counter-item">
            <span className="hero-counter-num">12+</span>
            <span className="hero-counter-label">Years</span>
          </div>
          <div className="hero-counter-item">
            <span className="hero-counter-num">40K</span>
            <span className="hero-counter-label">Cups Daily</span>
          </div>
          <div className="hero-counter-item">
            <span className="hero-counter-num">28</span>
            <span className="hero-counter-label">Origins</span>
          </div>
        </motion.div>
      </motion.div>

      <div className="hero-right">
        <motion.img
          className="hero-right-img"
          src="/images/hero.png"
          alt="Premium dark roast espresso"
          style={{ scale: imgScale, opacity: imgOpacity }}
          initial={{ scale: 1.3 }}
          animate={isInView ? { scale: 1.1 } : {}}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="hero-img-overlay" />
      </div>

      <div className="hero-scroll-indicator">
        <span className="hero-scroll-text">Scroll</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  )
}
