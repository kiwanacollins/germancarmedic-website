import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE, delay: i * 0.12 },
  }),
}

function PhoneFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div
      style={{
        background: '#111111',
        borderRadius: 40,
        border: '2px solid #27272a',
        overflow: 'hidden',
        padding: '12px 8px',
        width: 200,
        boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
        flexShrink: 0,
      }}
    >
      {/* Dynamic island */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
        <div style={{ width: 72, height: 7, background: '#000', borderRadius: 999 }} />
      </div>

      {/* Screenshot */}
      <div style={{ borderRadius: 24, overflow: 'hidden', lineHeight: 0 }}>
        <img
          src={src}
          alt={alt}
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />
      </div>

      {/* Home indicator */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
        <div style={{ width: 80, height: 4, background: '#27272a', borderRadius: 999 }} />
      </div>
    </div>
  )
}


export default function AppPreview() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="download"
      ref={ref}
      style={{
        background: '#ffffff',
        padding: 'clamp(64px, 8vw, 96px) 24px',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: EASE }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 700,
            fontSize: 'clamp(32px, 5vw, 56px)',
            color: '#0a0a0a',
            letterSpacing: '-0.03em',
            textAlign: 'center',
            marginBottom: 12,
            lineHeight: 1.1,
          }}
        >
          The tool that
          <br />
          lives in your pocket.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 17,
            color: '#52525b',
            maxWidth: 500,
            margin: '0 auto 56px',
            lineHeight: 1.6,
          }}
        >
          Available as a progressive web app and native iOS & Android app.
          Install it once, use it everywhere.
        </motion.p>

        {/* Phone mockups */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 16,
            position: 'relative',
          }}
        >
          {/* Radial glow */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '80%',
              height: '120%',
              background: 'radial-gradient(ellipse at center, rgba(14,165,233,0.06) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          <PhoneFrame src="/screen1.png" alt="VIN decoder screen" />

          <PhoneFrame src="/screen2.png" alt="360° vehicle viewer screen" />

          <PhoneFrame src="/screen3.png" alt="Part detail screen" />
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .phone-row > div:not(:nth-child(2)) { display: none; }
        }
      `}</style>
    </section>
  )
}
