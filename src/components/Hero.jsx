import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useLang } from '../contexts/LangContext'


function useCounter(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    const isFloat = String(target).includes('.')
    const numeric = parseFloat(target)
    if (isNaN(numeric)) { setCount(target); return }
    let startTime = null
    const step = (ts) => {
      if (!startTime) startTime = ts
      const progress = Math.min((ts - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * numeric))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [start, target, duration])
  return count
}

function StatItem({ num, label, suffix = '', delay }) {
  const [started, setStarted] = useState(false)
  const ref = useRef(null)
  const count = useCounter(parseInt(num) || 0, 2000, started)

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), delay * 1000 + 1200)
    return () => clearTimeout(timer)
  }, [delay])

  const hasAlpha = /[a-zA-Z]/.test(String(num))
  const display = isNaN(parseInt(num)) || hasAlpha ? `${num}${suffix}` : `${count}${suffix}`

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.3 + delay * 0.1, duration: 0.6 }}
      whileHover={{ background: 'rgba(196,154,42,0.12)' }}
      style={{
        padding: '22px 0', textAlign: 'center',
        background: 'rgba(7,43,66,0.88)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(196,154,42,0.25)',
        borderRight: 'none',
        transition: 'background 0.3s',
        position: 'relative',
      }}
    >
      <div style={{
        fontSize: 'clamp(24px,3vw,36px)', fontWeight: 900, lineHeight: 1,
        marginBottom: 5, letterSpacing: -1,
        background: 'linear-gradient(135deg, #C49A2A 0%, #F0C84A 50%, #C49A2A 100%)',
        backgroundSize: '200% auto',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        animation: 'shimmer 3s linear infinite',
      }}>{display}</div>
      <div style={{
        fontSize: 9, fontWeight: 700, letterSpacing: 3,
        color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase',
      }}>{label}</div>
    </motion.div>
  )
}

export default function Hero() {
  const { t } = useLang()
  const ref = useRef(null)
  const videoRef = useRef(null)
  const { scrollY } = useScroll()
  const contentY = useTransform(scrollY, [0, 600], [0, 70])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    v.play().catch(() => {})
  }, [])

  const stats = [
    { num: '350', suffix: '+', lbl: t.st1 },
    { num: '60',  suffix: '+', lbl: t.st2 },
    { num: '9.7M', suffix: '+', lbl: t.st3 },
    { num: '24/7', suffix: '', lbl: t.st4 },
  ]

  return (
    <section
      ref={ref}
      id="hero"
      style={{
        position: 'relative', height: '100vh', minHeight: 700,
        overflow: 'hidden', display: 'flex', alignItems: 'flex-start',
        background: '#0D47A1',
      }}
    >
      {/* Video background */}
      <video
        ref={videoRef}
        src="/videoplayback.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        controlsList="nodownload nofullscreen noremoteplayback"
        onContextMenu={e => e.preventDefault()}
        style={{
          position: 'absolute', inset: 0, zIndex: 0,
          width: '100%', height: '100%',
          objectFit: 'cover',
          pointerEvents: 'none',
        }}
      />
      {/* Full-cover shield  -  absorbs taps so native video UI can't be triggered */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 2 }} />

      {/* Left-side dark overlay so text stays readable */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'linear-gradient(105deg, rgba(4,30,56,0.94) 0%, rgba(7,43,66,0.78) 35%, rgba(7,43,66,0.30) 62%, rgba(7,43,66,0.00) 100%)',
      }} />

      {/* Dot grid overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        backgroundImage: 'radial-gradient(circle, rgba(196,154,42,0.08) 1px, transparent 1px)',
        backgroundSize: '38px 38px',
        maskImage: 'linear-gradient(to right, rgba(0,0,0,0.6) 0%, transparent 60%)',
        WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,0.6) 0%, transparent 60%)',
      }} />

      {/* Gold radial glow */}
      <motion.div
        animate={{ opacity: [0.06, 0.14, 0.06] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', inset: 0, zIndex: 2,
          background: 'radial-gradient(ellipse 55% 40% at 72% 58%, rgba(196,154,42,0.18), transparent 70%)',
          pointerEvents: 'none',
        }}
      />


      {/* Gold accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.5, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute', bottom: '20%', left: 0, right: '30%', zIndex: 4,
          height: 1, background: 'linear-gradient(to right, var(--gold), transparent)',
          transformOrigin: 'left', pointerEvents: 'none',
        }}
      />

      {/* Bottom fade */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 4,
        height: 260,
        background: 'linear-gradient(to top, rgba(225,245,254,0.85) 0%, rgba(225,245,254,0.3) 55%, transparent 100%)',
      }} />

      {/* Hero text */}
      <motion.div
        style={{ position: 'relative', zIndex: 6, y: contentY }}
        className="hero-content-pad"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 12,
            fontSize: 10, fontWeight: 700, letterSpacing: 6,
            textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 28,
          }}
        >
          <span style={{ width: 32, height: 1, background: 'var(--gold)', display: 'block' }} />
          {t.h_ey}
          <span style={{ width: 32, height: 1, background: 'var(--gold)', display: 'block' }} />
        </motion.div>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.52, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: 'clamp(46px, 7vw, 96px)', fontWeight: 900, color: '#fff',
            lineHeight: 0.93, letterSpacing: '-2px', marginBottom: 28,
          }}
        >
          <span style={{ display: 'block' }}>{t.h_l1}</span>
          <span style={{
            display: 'inline-block',
            background: 'linear-gradient(135deg, #C49A2A 0%, #F0C84A 50%, #C49A2A 100%)',
            backgroundSize: '200% auto',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            animation: 'shimmer 4s linear infinite',
            paddingRight: '8px',
          }}>{t.h_l2}</span>
          <span style={{ display: 'block' }}>{t.h_l3}</span>
        </motion.h1>

        {/* Partner badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.76, duration: 0.7 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            padding: '10px 18px 10px 12px',
            background: 'rgba(196,154,42,0.12)',
            border: '1px solid rgba(196,154,42,0.45)',
            borderRadius: 40,
            marginBottom: 48,
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
            <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"
              fill="rgba(196,154,42,0.9)" stroke="rgba(196,154,42,1)" strokeWidth="1.2" />
          </svg>
          <span style={{
            fontSize: 12, fontWeight: 600, letterSpacing: 0.3,
            color: 'rgba(255,255,255,0.88)',
          }}>
            {t.h_badge}
          </span>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
          style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}
        >
          <HeroBtn href="#contact" primary>{t.h_c1}</HeroBtn>
          <HeroBtn href="#services">{t.h_c2}</HeroBtn>
        </motion.div>
      </motion.div>

      {/* Stats bar */}
      <div
        className="hero-stats-bar"
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 7,
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          borderTop: '1px solid rgba(196,154,42,0.12)',
        }}
      >
        {stats.map(({ num, suffix, lbl }, i) => (
          <div
            key={i}
            style={{ borderRight: i < 3 ? '1px solid rgba(196,154,42,0.08)' : 'none' }}
          >
            <StatItem num={num} suffix={suffix} label={lbl} delay={i} />
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="scroll-indicator"
        style={{
          position: 'absolute', bottom: 110, left: '50%',
          transform: 'translateX(-50%)', zIndex: 7,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        }}
      >
        <span style={{ fontSize: 8, fontWeight: 700, letterSpacing: 4, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: 1, height: 40,
            background: 'linear-gradient(to bottom, var(--gold), transparent)',
          }}
        />
      </motion.div>

      <style>{`
        .hero-content-pad {
          padding: clamp(110px, 18vh, 190px) 70px 120px;
          max-width: 680px;
        }
        @media (max-width: 1100px) {
          .hero-content-pad { padding: clamp(100px, 16vh, 160px) 32px 100px !important; }
        }
        @media (max-width: 768px) {
          .hero-content-pad { padding: 100px 24px 80px !important; max-width: 100% !important; }
          .hero-stats-bar { grid-template-columns: repeat(2, 1fr) !important; }
          .hero-stats-bar > div:nth-child(2) { border-right: none !important; }
          .scroll-indicator { display: none !important; }
        }
        @media (max-width: 480px) {
          .hero-content-pad { padding: 90px 20px 70px !important; }
          .hero-stats-bar { display: none !important; }
        }
      `}</style>
    </section>
  )
}

function HeroBtn({ href, primary, children }) {
  const [hov, setHov] = useState(false)
  return (
    <motion.a
      href={href}
      onClick={e => { e.preventDefault(); document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }) }}
      onHoverStart={() => setHov(true)}
      onHoverEnd={() => setHov(false)}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.97 }}
      style={{
        background: primary ? (hov ? 'transparent' : 'var(--gold)') : 'transparent',
        color: primary ? (hov ? 'var(--gold)' : 'var(--navy)') : (hov ? '#fff' : 'rgba(255,255,255,0.85)'),
        padding: '14px 36px', borderRadius: 2,
        fontSize: 10, fontWeight: primary ? 800 : 700,
        letterSpacing: '3px', textTransform: 'uppercase', cursor: 'pointer',
        border: primary ? '2px solid var(--gold)' : '2px solid rgba(255,255,255,0.22)',
        transition: 'all 0.3s', display: 'inline-block',
        boxShadow: primary && hov ? '0 16px 48px rgba(196,154,42,0.3)' : 'none',
      }}
    >
      {children}
    </motion.a>
  )
}
