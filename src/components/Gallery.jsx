import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const galleryItems = [
  { id: 1, src: '/images/interior.png', title: 'The Dark Lounge', span: 'tall' },
  { id: 2, src: '/images/beans.png', title: 'Single Origin Selection' },
  { id: 3, src: '/images/latte.png', title: 'Artisan Latte Art' },
  { id: 4, src: '/images/pourover.png', title: 'The Ritual' },
  { id: 5, src: '/images/hero.png', title: 'Evening Ambience' },
]

export default function Gallery({ onHover, onLeave }) {
  const [lightbox, setLightbox] = useState(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="section gallery-section" id="gallery" ref={ref}>
      <div className="section-inner">
        <motion.div
          className="gallery-header"
          style={{ textAlign: 'center', marginBottom: '64px' }}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="section-label" style={{ justifyContent: 'center' }}><span className="section-label-line" />Gallery</p>
          <h2 className="section-heading">Inside <span className="accent">NOIR</span></h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>A glimpse into our world of dark luxury and aromatic bliss.</p>
        </motion.div>

        <div className="gallery-grid">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              className={`gallery-item ${item.span === 'tall' ? 'gallery-item-tall' : ''}`}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setLightbox(item)}
              onMouseEnter={onHover}
              onMouseLeave={onLeave}
            >
              <img src={item.src} alt={item.title} loading="lazy" />
              <div className="gallery-item-overlay">
                <span className="gallery-item-text">{item.title}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setLightbox(null)}
          >
            <motion.img
              src={lightbox.src}
              alt={lightbox.title}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lightbox-img"
            />
            <motion.p
              className="lightbox-title"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15 }}
            >
              {lightbox.title}
            </motion.p>
            <p className="lightbox-close">Click anywhere to close</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
