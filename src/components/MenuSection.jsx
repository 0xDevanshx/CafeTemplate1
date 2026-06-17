import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const categories = [
  { id: 'all', label: 'All' },
  { id: 'coffee', label: 'Coffee' },
  { id: 'cold', label: 'Cold Brew' },
  { id: 'food', label: 'Food' },
]

const menuItems = [
  { id: 1, num: '01', title: 'Noir Espresso', desc: 'Double shot of our signature dark blend. Bold, smoky, with notes of dark chocolate.', price: '$4.50', tag: 'SIGNATURE', category: 'coffee', image: '/images/hero.png' },
  { id: 2, num: '02', title: 'Golden Latte', desc: 'Velvety steamed milk meets our house espresso, crowned with intricate latte art.', price: '$6.20', tag: 'POPULAR', category: 'coffee', image: '/images/latte.png' },
  { id: 3, num: '03', title: 'Cold Press Reserve', desc: '48-hour cold pressed single origin. Served over hand-cut ice with vanilla essence.', price: '$7.80', tag: 'NEW', category: 'cold', image: '/images/pourover.png' },
  { id: 4, num: '04', title: 'Pour Over Ritual', desc: 'Hand-poured single origin through ceramic dripper. A meditative brewing experience.', price: '$8.50', tag: 'PREMIUM', category: 'coffee', image: '/images/pourover.png' },
  { id: 5, num: '05', title: 'Dark Velvet Cake', desc: 'Triple-layer dark chocolate cake with espresso ganache and gold leaf finish.', price: '$12.00', tag: 'CHEF\'S PICK', category: 'food', image: '/images/beans.png' },
  { id: 6, num: '06', title: 'Midnight Mocha', desc: 'Rich dark mocha with Belgian cocoa, topped with torched marshmallow cream.', price: '$7.50', tag: 'FAVORITE', category: 'coffee', image: '/images/latte.png' },
]

export default function MenuSection({ onHover, onLeave }) {
  const [activeTab, setActiveTab] = useState('all')
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const filtered = activeTab === 'all' ? menuItems : menuItems.filter(item => item.category === activeTab)

  return (
    <section className="section menu-section" id="menu" ref={ref}>
      <div className="section-inner">
        <motion.div
          className="menu-header"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="section-label"><span className="section-label-line" />Our Menu</p>
          <h2 className="section-heading">Curated <span className="accent">Selections</span></h2>
          <p className="section-desc">Every cup is a masterpiece. From bean selection to brewing method, we obsess over every detail.</p>
        </motion.div>

        <motion.div
          className="menu-tabs"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`menu-tab ${activeTab === cat.id ? 'active' : ''}`}
              onClick={() => setActiveTab(cat.id)}
              onMouseEnter={onHover}
              onMouseLeave={onLeave}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        <motion.div className="menu-grid" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                className="menu-card"
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={onHover}
                onMouseLeave={onLeave}
              >
                <div className="menu-card-img">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <div className="menu-card-overlay" />
                </div>
                <div className="menu-card-body">
                  <span className="menu-card-num">{item.num}</span>
                  <h3 className="menu-card-title">{item.title}</h3>
                  <p className="menu-card-desc">{item.desc}</p>
                  <div className="menu-card-footer">
                    <span className="menu-card-price">{item.price}</span>
                    <span className="menu-card-tag">{item.tag}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
