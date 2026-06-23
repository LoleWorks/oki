import { motion } from 'framer-motion'
import { useLang } from '../contexts/LangContext'
import { useReveal } from './useReveal'
import SectionLabel from './SectionLabel'

const pointIcons = [
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C49A2A" strokeWidth="2" key="a">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>,
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C49A2A" strokeWidth="2" key="b">
    <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>,
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C49A2A" strokeWidth="2" key="c">
    <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>,
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C49A2A" strokeWidth="2" key="d">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>,
]

export default function Why() {
  const { t } = useLang()
  const { ref: imgRef, isInView: imgIn } = useReveal()
  const { ref: txtRef, isInView: txtIn } = useReveal()

  const points = [
    { title: t.w1t, desc: t.w1d },
    { title: t.w2t, desc: t.w2d },
    { title: t.w3t, desc: t.w3d },
    { title: t.w4t, desc: t.w4d },
  ]

  return (
    <section
      id="why"
      className="section-pad why-section"
      style={{
        padding: '110px 70px',
        background: 'var(--cream)',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Giant watermark */}
      <div style={{
        position: 'absolute', bottom: -60, right: -40, fontSize: 200, fontWeight: 900,
        color: 'rgba(12,74,110,0.04)', userSelect: 'none', pointerEvents: 'none',
        letterSpacing: -8, lineHeight: 1, zIndex: 0,
      }}>OKI WAY</div>

      {/* Subtle corner glow */}
      <div style={{
        position: 'absolute', top: 0, left: 0, width: 500, height: 500,
        background: 'radial-gradient(circle, rgba(196,154,42,0.06) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 0,
      }} />

      <div
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 90, alignItems: 'center', position: 'relative', zIndex: 1 }}
        className="why-grid"
      >
        {/* Visual column */}
        <motion.div
          ref={imgRef}
          initial={{ opacity: 0, x: -50 }}
          animate={imgIn ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="why-visual"
          style={{ position: 'relative' }}
        >
          {/* Gold frame accent */}
          <div style={{
            position: 'absolute', top: -12, left: -12, right: 12, bottom: 12,
            border: '1px solid rgba(196,154,42,0.2)',
            borderRadius: 8, zIndex: 0,
          }} />

          <div style={{ position: 'relative', zIndex: 1, borderRadius: 6, overflow: 'hidden' }}>
            <img
              src="https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?w=900&auto=format&fit=crop&q=85"
              alt="Cargo operations"
              style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover', display: 'block', filter: 'brightness(0.75) contrast(1.05)' }}
              loading="lazy"
            />
            {/* Overlay */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(10,22,40,0.85) 0%, transparent 60%)',
            }} />
          </div>

          {/* Experience badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute', bottom: -20, right: -20, zIndex: 2,
              background: 'var(--gold)',
              padding: '26px 30px', textAlign: 'center', borderRadius: 6,
              boxShadow: '0 20px 60px rgba(196,154,42,0.35)',
            }}
          >
            <div style={{ fontSize: 52, fontWeight: 900, color: 'var(--navy)', lineHeight: 1, letterSpacing: -3 }}>10+</div>
            <div style={{ fontSize: 9, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--navy)', marginTop: 4 }}>
              {t.yexp}
            </div>
          </motion.div>

          {/* Stats overlay at bottom of image */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 2,
            padding: '20px 24px',
            display: 'flex', gap: 24,
          }}>
            {[{ n: '350+', l: t.st1 }, { n: '60+', l: t.st2 }].map(({ n, l }, i) => (
              <div key={i}>
                <div style={{ fontSize: 22, fontWeight: 900, color: 'var(--gold)', letterSpacing: -1 }}>{n}</div>
                <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>{l}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Text column */}
        <motion.div
          ref={txtRef}
          initial={{ opacity: 0, x: 50 }}
          animate={txtIn ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionLabel>{t.sl2}</SectionLabel>
          <h2 style={{
            fontSize: 'clamp(36px, 4.5vw, 58px)', fontWeight: 900, lineHeight: 0.95,
            letterSpacing: '-2px', marginBottom: 18, color: 'var(--navy)',
          }}>
            {t.sh2a}<br />
            <span style={{
              background: 'linear-gradient(135deg, #C49A2A 0%, #F0C84A 50%, #C49A2A 100%)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundClip: 'text', animation: 'shimmer 4s linear infinite',
            }}>{t.sh2b}</span>
          </h2>
          <p style={{ fontSize: 14, color: 'rgba(12,74,110,0.55)', lineHeight: 1.88, maxWidth: 480, marginBottom: 36 }}>
            {t.sp2}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {points.map(({ title, desc }, i) => (
              <WhyPoint key={i} index={i} icon={pointIcons[i]} title={title} desc={desc} />
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          .why-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .why-visual { display: none !important; }
          .why-section { padding: 80px 28px !important; }
        }
      `}</style>
    </section>
  )
}

function WhyPoint({ index, icon, title, desc }) {
  const { ref, isInView } = useReveal()
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ x: 6 }}
      style={{
        display: 'flex', gap: 16, padding: '18px 20px',
        border: '1px solid rgba(12,74,110,0.09)',
        borderRadius: 6,
        background: 'rgba(255,255,255,0.7)',
        cursor: 'default', transition: 'all 0.3s',
        position: 'relative', overflow: 'hidden',
      }}
      className="why-point"
    >
      <style>{`.why-point:hover { background: rgba(196,154,42,0.08) !important; border-color: rgba(196,154,42,0.35) !important; }`}</style>

      {/* Left accent line */}
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: 2,
        background: 'linear-gradient(to bottom, var(--gold), transparent)',
        opacity: 0, transition: 'opacity 0.3s',
      }} className="why-point-line" />

      <div style={{
        width: 42, height: 42, flexShrink: 0,
        background: 'rgba(196,154,42,0.1)',
        borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--navy)', marginBottom: 4 }}>{title}</div>
        <div style={{ fontSize: 12, color: 'rgba(12,74,110,0.55)', lineHeight: 1.7 }}>{desc}</div>
      </div>
    </motion.div>
  )
}
