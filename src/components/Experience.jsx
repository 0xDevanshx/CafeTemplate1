import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { num: 12, suffix: '+', label: 'Years of Craft' },
  { num: 40, suffix: 'K+', label: 'Cups Served' },
  { num: 28, suffix: '', label: 'Bean Origins' },
  { num: 6, suffix: '', label: 'City Locations' },
]

function AnimatedCounter({ target, suffix, isInView }) {
  const [count, setCount] = useState(0)
  
  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 2000
    const startTime = Date.now()
    
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(target * eased))
      if (progress >= 1) clearInterval(timer)
    }, 30)
    
    return () => clearInterval(timer)
  }, [isInView, target])

  return <>{count}{suffix}</>
}

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="experience" ref={ref}>
      <div className="section-inner">
        <div className="experience-grid">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="experience-item"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="experience-num">
                <AnimatedCounter target={stat.num} suffix={stat.suffix} isInView={isInView} />
              </span>
              <span className="experience-label">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
