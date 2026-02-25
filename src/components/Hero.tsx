import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE, delay: i * 0.1 },
  }),
}

function PhoneMockup() {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 300,
        margin: '0 auto',
      }}
    >
      {/* Ambient glow */}
      <div
        style={{
          position: 'absolute',
          inset: '-25%',
          background: 'radial-gradient(ellipse at center, rgba(14,165,233,0.20) 0%, transparent 68%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Phone frame */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          background: '#111111',
          borderRadius: 44,
          border: '2px solid #27272a',
          overflow: 'hidden',
          boxShadow: '0 0 80px rgba(14,165,233,0.12), 0 40px 80px rgba(0,0,0,0.6)',
          padding: '14px 10px',
        }}
      >
        {/* Dynamic island pill */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
          <div style={{ width: 90, height: 8, background: '#000', borderRadius: 999 }} />
        </div>

        {/* Screenshot */}
        <div style={{ borderRadius: 28, overflow: 'hidden', lineHeight: 0 }}>
          <img
            src="/app-screen.png"
            alt="German Car Medic app — VIN decoder screen"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>

        {/* Home indicator */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 10 }}>
          <div style={{ width: 100, height: 5, background: '#27272a', borderRadius: 999 }} />
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const trustSignals = [
    'BMW · Audi · Mercedes · VW · Porsche',
    'iOS & Android',
    'Works Offline',
  ]

  return (
    <section
      id="hero"
      style={{
        background: '#0a0a0a',
        minHeight: '100dvh',
        display: 'flex',
        alignItems: 'center',
        padding: '96px 0 80px',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 24px',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 64,
          alignItems: 'center',
        }}
        className="hero-grid"
      >
        {/* Left column */}
        <div style={{ maxWidth: 560 }}>
          {/* Eyebrow pill */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{ marginBottom: 24 }}
          >
            <span
              style={{
                display: 'inline-block',
                border: '1px solid #0ea5e9',
                color: '#0ea5e9',
                borderRadius: 999,
                padding: '4px 12px',
                fontSize: 13,
                fontWeight: 500,
                fontFamily: "'Inter', sans-serif",
              }}
            >
              For Professional Mechanics
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(40px, 6vw, 72px)',
              color: '#ffffff',
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
              marginBottom: 24,
            }}
          >
            Scan the VIN.
            <br />
            See the Car.
            <br />
            <span style={{ color: '#0ea5e9' }}>Know the Parts.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: 18,
              color: '#a1a1aa',
              lineHeight: 1.7,
              maxWidth: 480,
              marginBottom: 36,
            }}
          >
            German Car Medic decodes any German vehicle VIN in seconds, renders a 360° interactive
            model, and tells you exactly which spare parts you need — all from your phone.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 32 }}
          >
            <a
              href="#download"
              style={{
                display: 'inline-block',
                background: '#0ea5e9',
                color: '#ffffff',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: 15,
                padding: '14px 28px',
                borderRadius: 8,
                textDecoration: 'none',
                transition: 'transform 0.15s cubic-bezier(0.25,0.46,0.45,0.94), background 0.15s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.02)'
                e.currentTarget.style.background = '#0284c7'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)'
                e.currentTarget.style.background = '#0ea5e9'
              }}
            >
              Download the App
            </a>

            <a
              href="#features"
              style={{
                display: 'inline-block',
                background: 'transparent',
                color: '#ffffff',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: 15,
                padding: '14px 28px',
                borderRadius: 8,
                textDecoration: 'none',
                border: '1px solid #3f3f46',
                transition: 'border-color 0.2s, transform 0.15s cubic-bezier(0.25,0.46,0.45,0.94)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#0ea5e9'
                e.currentTarget.style.transform = 'scale(1.02)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#3f3f46'
                e.currentTarget.style.transform = 'scale(1)'
              }}
            >
              Try the Web App
            </a>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}
          >
            {trustSignals.map((signal) => (
              <div
                key={signal}
                style={{ display: 'flex', alignItems: 'center', gap: 6 }}
              >
                <CheckCircle size={14} color="#10b981" />
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 13,
                    color: '#71717a',
                  }}
                >
                  {signal}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right column — phone mockup */}
        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
        >
          <PhoneMockup />
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
