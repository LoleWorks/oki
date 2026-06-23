import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLang } from '../contexts/LangContext'
import { useReveal } from './useReveal'
import SectionLabel from './SectionLabel'

const aircraft = [
  {
    name: 'Boeing 747-8F',
    img: '/silkway747-8.jpg',
    reg: '4K-BCG', capacity: '140 t', range: '8,130 km', volume: '858 m3', speed: '988 km/h',
  },
  {
    name: 'Boeing 777F',
    img: '/silkway boeing 777.png',
    reg: '4K-SW888', capacity: '103 t', range: '9,200 km', volume: '653 m3', speed: '905 km/h',
  },
]

export default function Fleet() {
  const { t } = useLang()
  const { ref, isInView } = useReveal()
  return (
    <section id="fleet" className="fleet-section" style={{ padding: '110px 70px', background: 'var(--cream)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(to right, transparent, rgba(196,154,42,0.3), transparent)' }} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 70, alignItems: 'end', marginBottom: 60 }} className="fleet-intro-grid">
        <motion.div ref={ref} initial={{ opacity: 0, y: 44 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <SectionLabel>{t.sl3}</SectionLabel>
          <h2 style={{ fontSize: 'clamp(36px, 5vw, 62px)', fontWeight: 900, lineHeight: 0.95, letterSpacing: '-2px', color: 'var(--navy)' }}>
            {t.sh3a}<br /><span style={{ color: 'var(--gold)' }}>{t.sh3b}</span>
          </h2>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.15 }}>
          <p style={{ fontSize: 15, color: 'var(--text-m)', lineHeight: 1.85 }}>{t.sp3}</p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: 22, padding: '9px 18px', borderRadius: 4, background: 'rgba(196,154,42,0.08)', border: '1px solid rgba(196,154,42,0.2)' }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--gold)' }} />
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2.5, textTransform: 'uppercase', color: 'var(--gold)' }}>Silk Way Partner Fleet</span>
          </div>
        </motion.div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }} className="fleet-grid">
        {aircraft.map((plane, i) => <FleetCard key={i} index={i} plane={plane} t={t} />)}
        <FleetSummary t={t} />
      </div>
      <style>{`
        .fleet-section { padding: 110px 70px; }
        .fleet-intro-grid { grid-template-columns: 1fr 1fr; }
        .fleet-grid { grid-template-columns: repeat(3, 1fr); }
        @media (max-width: 1100px) {
          .fleet-section { padding: 80px 28px !important; }
          .fleet-intro-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .fleet-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .fleet-section { padding: 60px 20px !important; }
          .fleet-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function FleetSummary({ t }) {
  const { ref, isInView } = useReveal()
  const stats = [
    { num: '243 t', label: t.fsum_cap },
    { num: '1,511 m³', label: t.fsum_vol },
    { num: '9,200 km', label: t.fsum_range },
    { num: '988 km/h', label: t.fsum_speed },
  ]
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.24 }}
      style={{
        borderRadius: 8, overflow: 'hidden', background: 'var(--navy)',
        display: 'flex', flexDirection: 'column',
        boxShadow: '0 8px 32px rgba(10,22,40,0.12)',
        position: 'relative',
      }}
    >
      {/* Gold top accent */}
      <div style={{ height: 3, background: 'linear-gradient(90deg, var(--gold), transparent)' }} />

      <div style={{ padding: '32px 28px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Label */}
        <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 3.5, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 14 }}>
          Silk Way Fleet
        </div>

        <div style={{ fontSize: 20, fontWeight: 900, color: '#fff', letterSpacing: -0.5, lineHeight: 1.2, marginBottom: 28 }}>
          {t.fsum_title}
        </div>

        {/* Stats grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 14px', marginBottom: 32 }}>
          {stats.map(({ num, label }, i) => (
            <div key={i} style={{ padding: '14px 14px', background: 'rgba(255,255,255,0.04)', borderRadius: 4, border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: 2, color: 'rgba(255,255,255,0.28)', textTransform: 'uppercase', marginBottom: 5 }}>{label}</div>
              <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--gold)' }}>{num}</div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'rgba(196,154,42,0.15)', marginBottom: 28 }} />

        {/* Feature list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
          {[t.fsum_feat1, t.fsum_feat2, t.fsum_feat3].map((feat, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--gold)', marginTop: 5, flexShrink: 0 }} />
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', lineHeight: 1.55 }}>{feat}</span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 'auto' }}>
          <a
            href="#contact"
            onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            style={{
              display: 'block', textAlign: 'center',
              padding: '13px 20px', borderRadius: 3,
              background: 'var(--gold)', color: 'var(--navy)',
              fontSize: 10, fontWeight: 800, letterSpacing: 3, textTransform: 'uppercase',
              textDecoration: 'none', transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => e.target.style.opacity = '0.85'}
            onMouseLeave={e => e.target.style.opacity = '1'}
          >
            {t.fsum_btn}
          </a>
        </div>
      </div>
    </motion.div>
  )
}

function FleetCard({ index, plane, t }) {
  const [hov, setHov] = useState(false)
  const { ref, isInView } = useReveal()
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: index * 0.12 }} onHoverStart={() => setHov(true)} onHoverEnd={() => setHov(false)}
      style={{ borderRadius: 8, overflow: 'hidden', background: 'var(--navy)', boxShadow: hov ? '0 32px 80px rgba(10,22,40,0.4), 0 0 0 1px rgba(196,154,42,0.25)' : '0 8px 32px rgba(10,22,40,0.12)', transition: 'box-shadow 0.4s, transform 0.4s', transform: hov ? 'translateY(-10px)' : 'translateY(0)', position: 'relative' }}
    >
      <div style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden' }}>
        <motion.img src={plane.img} alt={plane.name} animate={hov ? { scale: 1.08 } : { scale: 1 }} transition={{ duration: 0.6 }} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} loading="lazy" onError={e => { e.target.src = 'https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=900' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,22,40,1) 0%, rgba(10,22,40,0.2) 55%, transparent 100%)' }} />
        <div style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(6,14,28,0.85)', backdropFilter: 'blur(10px)', border: '1px solid rgba(196,154,42,0.3)', padding: '4px 10px', borderRadius: 3, fontSize: 9, fontWeight: 700, letterSpacing: 2, color: 'var(--gold)', textTransform: 'uppercase' }}>{plane.reg}</div>
      </div>
      <div style={{ padding: '22px 24px 26px' }}>
        <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 3.5, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 6 }}>{t.ftag}</div>
        <div style={{ fontSize: 22, fontWeight: 900, color: '#fff', letterSpacing: -0.8, marginBottom: 18 }}>{plane.name}</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 14px' }}>
          {[{ k: t.fk1, v: plane.capacity },{ k: t.fk2, v: plane.range },{ k: t.fk3, v: plane.volume },{ k: t.fk4, v: plane.speed }].map(({ k, v }, i) => (
            <div key={i} style={{ padding: '10px 12px', background: 'rgba(255,255,255,0.04)', borderRadius: 4, border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: 2, color: 'rgba(255,255,255,0.28)', textTransform: 'uppercase', marginBottom: 4 }}>{k}</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: hov ? 'var(--gold)' : '#fff', transition: 'color 0.3s' }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, var(--gold), transparent)', transform: hov ? 'scaleX(1)' : 'scaleX(0)', transformOrigin: 'left', transition: 'transform 0.45s' }} />
    </motion.div>
  )
}
