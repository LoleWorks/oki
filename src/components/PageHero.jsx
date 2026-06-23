import { useEffect } from 'react'
import { motion } from 'framer-motion'

export default function PageHero({ label, title, titleGold, subtitle, seoTitle }) {
  useEffect(() => {
    document.title = seoTitle || `${title} | OKI WAY Logistics`
  }, [seoTitle, title])

  return (
    <div style={{
      background: 'var(--navy)',
      padding: '140px 70px 72px',
      position: 'relative',
      overflow: 'hidden',
    }} className="page-hero-pad">
      {/* Background dot grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(circle, rgba(196,154,42,0.07) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
        pointerEvents: 'none',
      }} />
      {/* Gold glow */}
      <div style={{
        position: 'absolute', top: -120, right: -120,
        width: 400, height: 400,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(196,154,42,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        style={{ position: 'relative', zIndex: 1, maxWidth: 800 }}
      >
        <div style={{
          fontSize: 9, fontWeight: 700, letterSpacing: 4,
          textTransform: 'uppercase', color: 'var(--gold)',
          marginBottom: 18, display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <span style={{ opacity: 0.5 }}>OKI WAY</span>
          <span style={{ opacity: 0.3 }}>·</span>
          <span>{label}</span>
        </div>

        <h1 style={{
          fontSize: 'clamp(38px, 5.5vw, 68px)',
          fontWeight: 900, lineHeight: 0.92,
          letterSpacing: '-2.5px', color: '#fff',
          marginBottom: 20,
        }}>
          {title}
          {titleGold && <><br /><span style={{ color: 'var(--gold)' }}>{titleGold}</span></>}
        </h1>

        <p style={{
          fontSize: 15, color: 'rgba(255,255,255,0.5)',
          lineHeight: 1.8, maxWidth: 540,
        }}>
          {subtitle}
        </p>
      </motion.div>

      {/* Bottom gold line */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 1,
        background: 'linear-gradient(to right, var(--gold), rgba(196,154,42,0.3), transparent)',
      }} />

      <style>{`
        .page-hero-pad { padding: 140px 70px 72px; }
        @media (max-width: 768px) { .page-hero-pad { padding: 120px 28px 56px; } }
      `}</style>
    </div>
  )
}
