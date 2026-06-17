import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Contact({ onHover, onLeave }) {
  const [submitted, setSubmitted] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="section" id="contact" ref={ref}>
      <div className="contact-grid">
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="section-label"><span className="section-label-line" />Contact</p>
          <h2 className="section-heading">Find <span className="accent">Us</span></h2>

          <div className="contact-detail">
            <p className="contact-detail-label">Location</p>
            <p className="contact-detail-value">23 Shadow Lane, District 7<br />New York, NY 10013</p>
          </div>
          <div className="contact-detail">
            <p className="contact-detail-label">Hours</p>
            <p className="contact-detail-value">Mon — Fri: 7AM — 11PM<br />Sat — Sun: 8AM — Midnight</p>
          </div>
          <div className="contact-detail">
            <p className="contact-detail-label">Reach Us</p>
            <p className="contact-detail-value">+1 (212) 555-0199<br />hello@noircafe.com</p>
          </div>

          <div className="footer-socials" style={{ marginTop: '32px' }}>
            <a href="#" className="footer-social" onMouseEnter={onHover} onMouseLeave={onLeave}>Instagram</a>
            <a href="#" className="footer-social" onMouseEnter={onHover} onMouseLeave={onLeave}>Twitter</a>
            <a href="#" className="footer-social" onMouseEnter={onHover} onMouseLeave={onLeave}>TikTok</a>
          </div>
        </motion.div>

        <motion.div
          className="contact-form"
          initial={{ opacity: 0, x: 40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h3 className="contact-form-title">Reserve a Table</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Name</label>
                <input type="text" className="form-input" placeholder="Your name" required />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" className="form-input" placeholder="your@email.com" required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Date</label>
                <input type="date" className="form-input" required />
              </div>
              <div className="form-group">
                <label className="form-label">Guests</label>
                <input type="number" className="form-input" placeholder="2" min="1" max="20" required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Special Requests</label>
              <textarea className="form-input form-textarea" placeholder="Any preferences or dietary needs..." />
            </div>
            <motion.button
              type="submit"
              className="form-submit"
              onMouseEnter={onHover}
              onMouseLeave={onLeave}
              whileTap={{ scale: 0.97 }}
              animate={submitted ? { backgroundColor: '#1B4332' } : {}}
            >
              {submitted ? '✓ Reserved Successfully' : 'Reserve Now'}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
