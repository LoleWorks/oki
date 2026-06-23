import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLang } from '../contexts/LangContext'
import { useReveal } from './useReveal'
import SectionLabel from './SectionLabel'
import { AIRPORT_REGIONS } from '../data/airports'

export default function Routes() {
  const { t } = useLang()
  const { ref, isInView } = useReveal()
  const [selected, setSelected] = useState(null)

  return (
    <section id="routes" className="routes-section" style={{ padding: '110px 70px', background: 'var(--cream)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(196,154,42,0.06) 1px, transparent 1px)', backgroundSize: '36px 36px', pointerEvents: 'none' }} />
      <motion.div ref={ref} initial={{ opacity: 0, y: 44 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} style={{ position: 'relative', zIndex: 1 }}>
        <SectionLabel>{t.sl5}</SectionLabel>
        <h2 style={{ fontSize: 'clamp(36px, 5vw, 62px)', fontWeight: 900, lineHeight: 0.95, letterSpacing: '-2px', marginBottom: 18, color: 'var(--navy)' }}>
          {t.sh5a} <span style={{ color: 'var(--gold)' }}>{t.sh5b}</span>
        </h2>
        <p style={{ fontSize: 15, color: 'rgba(12,74,110,0.55)', lineHeight: 1.85, maxWidth: 520, marginBottom: 56 }}>{t.sp5}</p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, position: 'relative', zIndex: 1 }} className="routes-grid">
        {AIRPORT_REGIONS.map((region, i) => (
          <RouteCard key={region.id} index={i} region={region} t={t} onOpen={() => setSelected(region)} />
        ))}
      </div>

      <AnimatePresence>
        {selected && <AirportModal region={selected} t={t} onClose={() => setSelected(null)} />}
      </AnimatePresence>

      <style>{`
        .routes-section { padding: 110px 70px; }
        @media (max-width: 1200px) { .routes-section { padding: 80px 28px !important; } .routes-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 640px) { .routes-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}

function RouteCard({ index, region, t, onOpen }) {
  const { ref, isInView } = useReveal()
  const [hov, setHov] = useState(false)
  const preview = region.airports.slice(0, 3).map(a => a.city).join(' · ')

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 44 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.06 }}
      onClick={onOpen}
      onHoverStart={() => setHov(true)}
      onHoverEnd={() => setHov(false)}
      whileHover={{ y: -6 }}
      style={{ borderRadius: 8, overflow: 'hidden', position: 'relative', aspectRatio: '3/4', cursor: 'pointer' }}
    >
      <img
        src={region.image}
        alt={t[region.rtKey]}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.6s', transform: hov ? 'scale(1.06)' : 'scale(1)' }}
        loading="lazy"
      />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,14,28,0.97) 0%, rgba(6,14,28,0.55) 55%, rgba(6,14,28,0.15) 100%)' }} />

      <div style={{ position: 'absolute', inset: 0, padding: '18px 18px 22px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
        <div style={{ display: 'inline-block', padding: '4px 10px', borderRadius: 2, background: 'rgba(196,154,42,0.15)', border: '1px solid rgba(196,154,42,0.35)', fontSize: 8, fontWeight: 700, letterSpacing: 3, color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 8, alignSelf: 'flex-start' }}>
          {t[region.rbKey]}
        </div>
        <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 3, color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', marginBottom: 4 }}>
          {t[region.rrKey]}
        </div>
        <div style={{ fontSize: 17, fontWeight: 900, color: '#fff', letterSpacing: -0.5, marginBottom: 7, lineHeight: 1.15 }}>
          {t[region.rtKey]}
        </div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginBottom: 12 }}>
          {preview} {region.airports.length > 3 ? `+${region.airports.length - 3}` : ''}
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          fontSize: 9, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase',
          color: hov ? 'var(--gold)' : 'rgba(255,255,255,0.4)',
          transition: 'color 0.3s',
        }}>
          {t.view_airports} ({region.airports.length})
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, var(--gold), transparent)', opacity: hov ? 1 : 0.5, transition: 'opacity 0.3s' }} />
    </motion.div>
  )
}

function AirportModal({ region, t, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 9000,
        background: 'rgba(4,14,28,0.88)',
        backdropFilter: 'blur(10px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 20,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={e => e.stopPropagation()}
        style={{
          background: 'var(--navy)',
          border: '1px solid rgba(196,154,42,0.25)',
          borderRadius: 10,
          width: '100%',
          maxWidth: 740,
          maxHeight: '88vh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 40px 100px rgba(0,0,0,0.6)',
        }}
      >
        {/* Header */}
        <div style={{ position: 'relative', height: 160, flexShrink: 0, overflow: 'hidden' }}>
          <img src={region.image} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(6,14,28,0.95) 40%, rgba(6,14,28,0.6) 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, padding: '24px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 4, color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 5 }}>
              {t[region.rrKey]} · {region.airports.length} {t.airports_label}
            </div>
            <div style={{ fontSize: 26, fontWeight: 900, color: '#fff', letterSpacing: -0.5, lineHeight: 1.1 }}>
              {t[region.rtKey]}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              position: 'absolute', top: 16, right: 16,
              background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)',
              color: '#fff', width: 36, height: 36, borderRadius: '50%',
              cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(196,154,42,0.3)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
          >
            ✕
          </button>
        </div>

        {/* Airport list */}
        <div style={{ overflowY: 'auto', padding: '24px 28px 28px', flex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }} className="airport-grid">
            {region.airports.map((airport) => (
              <div
                key={airport.iata}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '12px 14px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 6,
                  transition: 'border-color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(196,154,42,0.3)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'}
              >
                <div style={{
                  flexShrink: 0,
                  background: 'var(--navy)',
                  border: '1px solid rgba(196,154,42,0.5)',
                  borderRadius: 4, padding: '4px 7px',
                  fontSize: 11, fontWeight: 800, letterSpacing: 1,
                  color: '#ffffff', fontFamily: 'monospace',
                  minWidth: 52, textAlign: 'center',
                }}>
                  {airport.iata}
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#fff', lineHeight: 1.3 }}>{airport.name}</div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>{airport.city}, {airport.country}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <style>{`
        @media (max-width: 600px) {
          .airport-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </motion.div>
  )
}
