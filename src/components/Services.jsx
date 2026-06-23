import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLang } from '../contexts/LangContext'
import { useReveal } from './useReveal'
import SectionLabel from './SectionLabel'

const icons = [
  // Express
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" key="e">
    <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/>
  </svg>,
  // Standard
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" key="s">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
    <polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
  </svg>,
  // Customs
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" key="c">
    <rect x="2" y="7" width="20" height="14" rx="2"/>
    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
    <line x1="12" y1="12" x2="12" y2="17"/><line x1="9.5" y1="14.5" x2="14.5" y2="14.5"/>
  </svg>,
  // Perishable
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" key="p">
    <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>
  </svg>,
  // Oversize
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" key="o">
    <polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/>
    <line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>
  </svg>,
  // Charter
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" key="ch">
    <line x1="22" y1="2" x2="11" y2="13"/>
    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>,
]

export default function Services() {
  const { t } = useLang()
  const { ref, isInView } = useReveal()

  const services = [
    { title: t.s1t, desc: t.s1d },
    { title: t.s2t, desc: t.s2d },
    { title: t.s3t, desc: t.s3d },
    { title: t.s4t, desc: t.s4d },
    { title: t.s5t, desc: t.s5d },
    { title: t.s6t, desc: t.s6d },
  ]

  return (
    <section
      id="services"
      className="section-pad"
      style={{
        padding: '110px 70px',
        background: '#ffffff',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Dot grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(circle, rgba(196,154,42,0.07) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
        pointerEvents: 'none',
      }} />

      {/* Background text */}
      <div style={{
        position: 'absolute', top: -30, right: -20, fontSize: 220, fontWeight: 900,
        color: 'rgba(12,74,110,0.04)', userSelect: 'none', pointerEvents: 'none',
        letterSpacing: -8, lineHeight: 1, zIndex: 0,
      }}>CARGO</div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 44 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <SectionLabel light>{t.sl1}</SectionLabel>
          <h2 style={{
            fontSize: 'clamp(36px, 5vw, 62px)', fontWeight: 900, lineHeight: 0.95,
            letterSpacing: '-2px', marginBottom: 18, color: 'var(--navy)',
          }}>
            {t.sh1a}<br />
            <span style={{
              background: 'linear-gradient(135deg, #C49A2A 0%, #F0C84A 60%, #C49A2A 100%)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundClip: 'text', animation: 'shimmer 4s linear infinite',
            }}>{t.sh1b}</span>
          </h2>
          <p style={{
            fontSize: 15, color: 'rgba(12,74,110,0.55)', lineHeight: 1.85,
            maxWidth: 500, marginBottom: 64, fontWeight: 400,
          }}>
            {t.sp1}
          </p>
        </motion.div>

        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1 }}
          className="services-grid"
        >
          {services.map((svc, i) => (
            <ServiceCard key={i} index={i} icon={icons[i]} title={svc.title} desc={svc.desc} num={String(i + 1).padStart(2, '0')} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          .services-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .section-pad { padding: 80px 28px !important; }
        }
        @media (max-width: 640px) {
          .services-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function ServiceCard({ index, icon, title, desc, num }) {
  const [hov, setHov] = useState(false)
  const { ref, isInView } = useReveal()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.08 }}
      onHoverStart={() => setHov(true)}
      onHoverEnd={() => setHov(false)}
      style={{
        background: hov ? 'rgba(196,154,42,0.06)' : 'rgba(12,74,110,0.02)',
        border: hov ? '1px solid rgba(196,154,42,0.35)' : '1px solid rgba(12,74,110,0.09)',
        padding: '46px 36px', position: 'relative', overflow: 'hidden',
        cursor: 'default', transition: 'all 0.4s',
        boxShadow: hov ? '0 0 0 1px rgba(196,154,42,0.2), inset 0 0 60px rgba(196,154,42,0.04)' : 'none',
      }}
    >
      {/* Gold top line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 2,
        background: 'linear-gradient(90deg, var(--gold), transparent)',
        transform: hov ? 'scaleX(1)' : 'scaleX(0)',
        transformOrigin: 'left', transition: 'transform 0.45s',
      }} />

      {/* Big number watermark */}
      <div style={{
        position: 'absolute', top: 16, right: 22, fontSize: 80, fontWeight: 900,
        color: hov ? 'rgba(196,154,42,0.10)' : 'rgba(12,74,110,0.05)',
        fontFamily: 'Georgia, serif', lineHeight: 1, transition: 'color 0.4s',
        userSelect: 'none',
      }}>{num}</div>

      {/* Icon */}
      <motion.div
        animate={hov ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
        transition={{ duration: 0.3 }}
        style={{
          width: 60, height: 60, borderRadius: 12,
          background: hov ? 'rgba(196,154,42,0.18)' : 'rgba(196,154,42,0.09)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 26, color: 'var(--gold)',
          boxShadow: hov ? '0 0 24px rgba(196,154,42,0.25)' : 'none',
          transition: 'background 0.4s, box-shadow 0.4s',
        }}
      >
        {icon}
      </motion.div>

      <div style={{
        fontSize: 16, fontWeight: 800, letterSpacing: -0.4, marginBottom: 10,
        color: 'var(--navy)', transition: 'color 0.4s',
      }}>
        {title}
      </div>
      <div style={{
        fontSize: 13, lineHeight: 1.78,
        color: hov ? 'rgba(12,74,110,0.65)' : 'rgba(12,74,110,0.5)',
        transition: 'color 0.4s',
      }}>
        {desc}
      </div>

      {/* Hover corner glow */}
      {hov && (
        <div style={{
          position: 'absolute', bottom: -40, right: -40,
          width: 120, height: 120,
          background: 'radial-gradient(circle, rgba(196,154,42,0.15), transparent 70%)',
          pointerEvents: 'none',
        }} />
      )}
    </motion.div>
  )
}
