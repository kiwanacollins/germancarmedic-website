import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]
const brands = ['BMW', 'Audi', 'Mercedes-Benz', 'Volkswagen', 'Porsche']

export default function BrandBar() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      ref={ref}
      style={{
        background: '#fafafa',
        borderTop: '1px solid #e4e4e7',
        borderBottom: '1px solid #e4e4e7',
        padding: '28px 24px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4 }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 14,
            fontWeight: 400,
            color: '#71717a',
            textAlign: 'center',
            marginBottom: 20,
          }}
        >
          Designed for professionals working with
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: EASE }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 'clamp(24px, 5vw, 56px)',
            flexWrap: 'wrap',
          }}
        >
          {brands.map((brand) => (
            <span
              key={brand}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                fontSize: 'clamp(14px, 2vw, 17px)',
                color: '#52525b',
                letterSpacing: '-0.01em',
                whiteSpace: 'nowrap',
              }}
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
