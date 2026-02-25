import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE, delay: i * 0.1 },
  }),
}

function ScanIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="5" height="5" rx="1"/>
      <rect x="16" y="3" width="5" height="5" rx="1"/>
      <rect x="3" y="16" width="5" height="5" rx="1"/>
      <line x1="21" y1="16" x2="21" y2="21"/>
      <line x1="16" y1="21" x2="21" y2="21"/>
      <line x1="16" y1="16" x2="17" y2="16"/>
      <line x1="10" y1="3" x2="10" y2="8"/>
      <line x1="3" y1="10" x2="8" y2="10"/>
      <line x1="12" y1="12" x2="12" y2="21"/>
      <line x1="12" y1="12" x2="21" y2="12"/>
    </svg>
  )
}

function RotateIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
      <path d="M3 3v5h5"/>
    </svg>
  )
}

function WrenchIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
    </svg>
  )
}

const steps = [
  {
    number: '01',
    icon: <ScanIcon />,
    title: 'Scan the VIN',
    description:
      'Type or scan the 17-digit VIN from any German vehicle. German Car Medic validates it instantly and fetches accurate manufacturer data.',
  },
  {
    number: '02',
    icon: <RotateIcon />,
    title: 'Visualize the Vehicle',
    description:
      'The app renders a detailed 360° interactive view of your exact car — make, model, year, and trim. Rotate it, zoom it, explore it.',
  },
  {
    number: '03',
    icon: <WrenchIcon />,
    title: 'Identify the Parts',
    description:
      'Tap any part on the vehicle. Get the part name, description, and a curated list of compatible spare parts — ready to order.',
  },
]

export default function HowItWorks() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="how-it-works"
      ref={ref}
      style={{
        background: '#ffffff',
        padding: 'clamp(64px, 8vw, 96px) 24px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: 12,
            letterSpacing: '0.1em',
            color: '#0ea5e9',
            textTransform: 'uppercase',
            textAlign: 'center',
            marginBottom: 12,
          }}
        >
          How It Works
        </motion.p>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.05, ease: EASE }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: 'clamp(28px, 4vw, 44px)',
            color: '#0a0a0a',
            letterSpacing: '-0.025em',
            textAlign: 'center',
            marginBottom: 56,
            lineHeight: 1.2,
          }}
        >
          From VIN to spare parts
          <br />
          in under 10 seconds
        </motion.h2>

        {/* Steps grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 24,
          }}
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              style={{
                background: '#ffffff',
                border: '1px solid #e4e4e7',
                borderRadius: 12,
                padding: 32,
                transition: 'box-shadow 0.2s, border-top-color 0.2s',
                cursor: 'default',
                borderTop: '2px solid transparent',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.05)'
                el.style.borderTopColor = '#0ea5e9'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.boxShadow = 'none'
                el.style.borderTopColor = 'transparent'
              }}
            >
              {/* Step number */}
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: 48,
                  color: '#e4e4e7',
                  lineHeight: 1,
                  marginBottom: 12,
                  userSelect: 'none',
                }}
              >
                {step.number}
              </div>

              {/* Icon */}
              <div style={{ marginBottom: 16 }}>{step.icon}</div>

              {/* Title */}
              <h3
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: 18,
                  color: '#0a0a0a',
                  marginBottom: 10,
                  letterSpacing: '-0.01em',
                }}
              >
                {step.title}
              </h3>

              {/* Description */}
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: 15,
                  color: '#52525b',
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
