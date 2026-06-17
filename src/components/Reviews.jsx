import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const reviews = [
  {
    id: 1,
    text: '"NOIR changed what I thought coffee could be. The dark roast is transcendent — smoky, deep, with a finish that lingers like a good memory."',
    name: 'Isabella Torres',
    role: 'Food Critic, The Daily',
    initials: 'IT'
  },
  {
    id: 2,
    text: '"The atmosphere alone is worth the visit. But pair it with their pour-over ritual and you have the most sophisticated coffee experience in the city."',
    name: 'James Whitaker',
    role: 'Architect & Regular',
    initials: 'JW'
  },
  {
    id: 3,
    text: '"I\'ve been to coffee houses in Tokyo, Melbourne, and Milan. NOIR stands shoulder to shoulder with the best of them. Truly world-class."',
    name: 'Priya Venkatesh',
    role: 'Travel Writer',
    initials: 'PV'
  },
]

export default function Reviews() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="section reviews-section" id="reviews" ref={ref}>
      <div className="section-inner">
        <motion.div
          style={{ textAlign: 'center', marginBottom: '64px' }}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="section-label" style={{ justifyContent: 'center' }}><span className="section-label-line" />Testimonials</p>
          <h2 className="section-heading">Words from <span className="accent">Our Guests</span></h2>
        </motion.div>

        <div className="reviews-grid">
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              className="review-card"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="review-card-quote">&ldquo;</span>
              <div className="review-stars">
                {[...Array(5)].map((_, j) => (
                  <span key={j} className="review-star">★</span>
                ))}
              </div>
              <p className="review-text">{review.text}</p>
              <div className="review-author">
                <div className="review-avatar">{review.initials}</div>
                <div>
                  <p className="review-name">{review.name}</p>
                  <p className="review-role">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
