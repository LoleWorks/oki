import { motion, useMotionValue, useTransform, animate, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { SITE_VARIANT } from '../config/siteConfig'

// Quadratic bezier: M 40,90 Q 240,15 440,90
// x_rel(t) = 400t
// y_rel(t) = -150t(1−t)
// rotation = 90 + atan2(-150(1-2t), 400) in degrees

// Country shape  -  loads /md.svg for Moldova, /Romania.svg for Romania
const COUNTRY_CONFIG = {
  md: {
    file: '/md.svg',
    groupId: 'features',
    viewBox: '0 0 1000 1000',
    width: 58, height: 70,
    dot: 'cx="600" cy="520"',
    label: 'Moldova',
  },
  ro: {
    file: '/Romania.svg',
    groupId: 'Layer_1',
    viewBox: '0 0 249.377 176.359',
    width: 80, height: 57,
    dot: 'cx="149" cy="132"',
    label: 'România',
  },
}

const CountryShape = () => {
  const [inner, setInner] = useState('')
  const config = COUNTRY_CONFIG[SITE_VARIANT] || COUNTRY_CONFIG.md

  useEffect(() => {
    fetch(config.file)
      .then(r => r.text())
      .then(text => {
        if (SITE_VARIANT === 'ro') {
          // Romania.svg has Illustrator namespace attrs that break injection.
          // Extract only the path d value and build a clean element.
          const dMatch = text.match(/\bd="([^"]+)"/)
          if (dMatch) setInner(`<path d="${dMatch[1]}"/>`)
        } else {
          const marker = `id="${config.groupId}"`
          const start = text.indexOf(marker)
          if (start === -1) return
          const gStart = text.lastIndexOf('<g', start)
          const end = text.lastIndexOf('</g>')
          if (gStart !== -1 && end !== -1) {
            setInner(text.slice(gStart, end + 4))
          }
        }
      })
  }, [])

  const dotR = SITE_VARIANT === 'ro' ? '4' : '28'
  const strokeW = SITE_VARIANT === 'ro' ? '1.5' : '4'

  return (
    <svg
      viewBox={config.viewBox}
      width={config.width}
      height={config.height}
      fill="rgba(196,154,42,0.18)"
      stroke="rgba(196,154,42,0.45)"
      strokeWidth={strokeW}
      strokeLinejoin="round"
      style={{ display: 'block' }}
      dangerouslySetInnerHTML={{
        __html: inner + (inner ? `<circle ${config.dot} r="${dotR}" fill="#C49A2A" stroke="none"/>` : ''),
      }}
    />
  )
}

// Globe / world wireframe icon (no emoji)
const GlobeShape = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    {/* Outer circle */}
    <circle cx="20" cy="20" r="17" stroke="var(--gold)" strokeWidth="1.5" fill="rgba(196,154,42,0.08)" />
    {/* Latitude lines */}
    <ellipse cx="20" cy="20" rx="17" ry="8" stroke="rgba(196,154,42,0.4)" strokeWidth="1" fill="none" />
    <line x1="3" y1="20" x2="37" y2="20" stroke="rgba(196,154,42,0.4)" strokeWidth="1" />
    {/* Meridian / longitude line */}
    <ellipse cx="20" cy="20" rx="8" ry="17" stroke="rgba(196,154,42,0.4)" strokeWidth="1" fill="none" />
    {/* Center dot */}
    <circle cx="20" cy="20" r="2.5" fill="var(--gold)" />
  </svg>
)

export default function TransitionOverlay({ active }) {
  const progress = useMotionValue(0)

  // Plane travels left→right: Global to Moldova
  const planeX = useTransform(progress, t => 402 * t)
  const planeY = useTransform(progress, t => -150 * t * (1 - t))
  const planeRotate = useTransform(progress, t => {
    const dx = 402
    const dy = -150 * (1 - 2 * t)
    return 90 + Math.atan2(dy, dx) * (180 / Math.PI)
  })

  useEffect(() => {
    if (active) {
      progress.set(0)
      const controls = animate(progress, 1, {
        duration: 1.1,
        ease: [0.37, 0, 0.63, 1],
        delay: 0.2,
      })
      return controls.stop
    }
  }, [active])

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: '#fff',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            gap: 32,
          }}
        >
          {/* Logo */}
          <img
            src="/Logo oki.png"
            alt="OKI WAY"
            style={{ height: 48, width: 'auto', opacity: 0.9 }}
          />

          {/* Flight path */}
          <div style={{ position: 'relative', width: 520, height: 120, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>

            {/* Globe icon  -  left anchor */}
            <div style={{ position: 'absolute', left: 0, bottom: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <GlobeShape />
              <span style={{ fontSize: 8, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(12,74,110,0.45)' }}>Global</span>
            </div>

            {/* Dashed arc SVG  -  drawn over the icon anchors */}
            <svg
              viewBox="0 0 520 120"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible', pointerEvents: 'none' }}
            >
              {/* Arc path from center of Globe icon to center of Moldova icon */}
              <path
                d="M 59,80 Q 260,10 461,80"
                fill="none"
                stroke="rgba(196,154,42,0.3)"
                strokeWidth="1.5"
                strokeDasharray="5 4"
              />
            </svg>

            {/* Country icon  -  right anchor */}
            <div style={{ position: 'absolute', right: 0, bottom: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <CountryShape />
              <span style={{ fontSize: 8, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(12,74,110,0.45)' }}>{COUNTRY_CONFIG[SITE_VARIANT]?.label}</span>
            </div>

            {/* Animated plane following bezier arc */}
            {/* Arc: from Globe (59,80) to Moldova (461,80)  -  plane travels left→right */}
            {/* Plane starts at Globe (left: 59) and moves +402 to reach Moldova */}
            <motion.div
              style={{
                position: 'absolute',
                left: 59,
                top: 80,
                x: planeX,
                y: planeY,
              }}
            >
              <motion.div style={{ rotate: planeRotate, marginLeft: -14, marginTop: -14 }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="var(--navy)">
                  <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
                </svg>
              </motion.div>
            </motion.div>
          </div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            style={{
              fontSize: 9, fontWeight: 700, letterSpacing: 4,
              textTransform: 'uppercase', color: 'rgba(12,74,110,0.25)',
            }}
          >
            OKI WAY Logistics
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
