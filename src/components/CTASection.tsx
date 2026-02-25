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

function AppleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
    </svg>
  )
}

function AndroidIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.523 15.341c-.504 0-.912-.408-.912-.912V8.607c0-.504.408-.912.912-.912s.912.408.912.912v5.822c0 .504-.408.912-.912.912zm-11.046 0c-.504 0-.912-.408-.912-.912V8.607c0-.504.408-.912.912-.912s.912.408.912.912v5.822c0 .504-.408.912-.912.912zm1.765 3.073c0 .504.408.912.912.912h.622v2.762c0 .504.408.912.912.912s.912-.408.912-.912v-2.762h1.224v2.762c0 .504.408.912.912.912s.912-.408.912-.912v-2.762h.622c.504 0 .912-.408.912-.912V8.999H8.242v9.415zm8.478-12.049l.868-1.594c.048-.088.015-.199-.074-.247-.088-.048-.199-.015-.247.073l-.878 1.612C15.467 5.673 13.813 5.25 12 5.25s-3.467.423-4.389.959L6.733 4.597c-.048-.088-.159-.121-.247-.073-.088.048-.122.159-.074.247l.868 1.594C5.42 7.24 4.5 8.701 4.5 10.333h15c0-1.632-.92-3.093-2.78-3.968z"/>
    </svg>
  )
}

export default function CTASection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="cta"
      ref={ref}
      style={{
        background: '#0a0a0a',
        padding: 'clamp(80px, 10vw, 128px) 24px',
        textAlign: 'center',
        borderTop: '1px solid #1f1f1f',
      }}
    >
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        {/* Eyebrow */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{ marginBottom: 20 }}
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
            Available Now
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(36px, 5vw, 60px)',
            color: '#ffffff',
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
            marginBottom: 20,
          }}
        >
          Start diagnosing faster.
        </motion.h2>

        {/* Sub-copy */}
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: 18,
            color: '#a1a1aa',
            lineHeight: 1.7,
            marginBottom: 44,
          }}
        >
          Join mechanics already using German Car Medic to work smarter.
          Free to try. No account required for your first scan.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 20 }}
        >
          <a
            href="#"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: '#0ea5e9',
              color: '#ffffff',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: 15,
              padding: '14px 24px',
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
            <AppleIcon />
            Download on iOS
          </a>

          <a
            href="#"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: '#0a0a0a',
              color: '#ffffff',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: 15,
              padding: '14px 24px',
              borderRadius: 8,
              textDecoration: 'none',
              border: '1px solid #3f3f46',
              transition: 'transform 0.15s cubic-bezier(0.25,0.46,0.45,0.94), border-color 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.02)'
              e.currentTarget.style.borderColor = '#0ea5e9'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)'
              e.currentTarget.style.borderColor = '#3f3f46'
            }}
          >
            <AndroidIcon />
            Get on Android
          </a>
        </motion.div>

        {/* Web app link */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{ marginBottom: 16 }}
        >
          <a
            href="#"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
              fontSize: 15,
              color: '#0ea5e9',
              textDecoration: 'none',
              transition: 'text-decoration 0.15s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
            onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
          >
            Open Web App →
          </a>
        </motion.div>

        <motion.p
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 13,
            color: '#71717a',
          }}
        >
          Also available as a PWA — install directly from your browser.
        </motion.p>
      </div>
    </section>
  )
}
