import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const letterVariants = {
  hidden: { y: 100, opacity: 0, rotateX: -90 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    rotateX: 0,
    transition: {
      delay: 0.6 + i * 0.08,
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1]
    }
  })
}

export default function Preloader() {
  const [count, setCount] = useState(0)
  const text = 'NOIR'

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => {
        if (prev >= 100) { clearInterval(interval); return 100 }
        return prev + Math.floor(Math.random() * 8) + 2
      })
    }, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      className="preloader"
      initial={{ opacity: 1 }}
      exit={{
        clipPath: 'inset(0 0 100% 0)',
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.1 }
      }}
    >
      <motion.div
        className="preloader-line"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.3, duration: 2, ease: [0.16, 1, 0.3, 1] }}
      />

      <div className="preloader-content">
        <div className="preloader-text" aria-label={text}>
          {text.split('').map((char, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={letterVariants}
              initial="hidden"
              animate="visible"
              style={{ display: 'inline-block' }}
            >
              {char}
            </motion.span>
          ))}
        </div>
        <motion.p
          className="preloader-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          Premium Coffee Experience
        </motion.p>
      </div>

      <motion.div
        className="preloader-counter"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <span className="preloader-counter-text">
          {Math.min(count, 100)}
        </span>
      </motion.div>
    </motion.div>
  )
}
