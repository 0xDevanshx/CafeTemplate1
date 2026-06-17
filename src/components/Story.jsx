import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Story() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="section" id="story" ref={ref}>
      <div className="story-grid">
        <motion.div
          className="story-image"
          initial={{ clipPath: 'inset(0 100% 0 0)' }}
          animate={isInView ? { clipPath: 'inset(0 0% 0 0)' } : {}}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
        >
          <img src="/images/pourover.png" alt="Artisan coffee pour-over brewing" />
        </motion.div>

        <div className="story-content">
          <motion.p
            className="section-label"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <span className="section-label-line" />Our Story
          </motion.p>

          <motion.h2
            className="section-heading"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            Born from <span className="accent">Obsession</span>
          </motion.h2>

          <motion.blockquote
            className="story-quote"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            "We don't just make coffee. We compose it — note by note, roast by roast, cup by cup."
          </motion.blockquote>

          <motion.p
            className="story-text"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            NOIR was born in 2018 in a dimly lit basement, where two obsessive roasters 
            decided the world deserved better coffee. We source directly from family farms 
            across Ethiopia, Colombia, and Sumatra — paying above fair trade, always.
          </motion.p>

          <motion.p
            className="story-text"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1, duration: 0.6 }}
          >
            Every batch is micro-roasted in-house, every cup is brewed with intention. 
            Our space is designed to slow you down — to let the aroma settle, to let the 
            conversation flow, to let the world outside fade away.
          </motion.p>

          <motion.div
            className="story-signature"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <span className="story-signature-line" />
            <span className="story-signature-text">Elena & Marcus, Founders</span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
