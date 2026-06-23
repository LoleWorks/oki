import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SITE_VARIANT, SITE_URLS } from '../config/siteConfig'

const IS_DEV = import.meta.env.DEV

const STORAGE_KEY = 'oki_region_chosen'

export default function GeoPopup() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      // Small delay so the page renders first
      const t = setTimeout(() => setVisible(true), 600)
      return () => clearTimeout(t)
    }
  }, [])

  const choose = (variant) => {
    localStorage.setItem(STORAGE_KEY, variant)
    setVisible(false)
    if (!IS_DEV && variant !== SITE_VARIANT) {
      window.location.href = SITE_URLS[variant]
    }
  }

  const dismiss = () => {
    localStorage.setItem(STORAGE_KEY, SITE_VARIANT)
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: 'rgba(4,18,36,0.96)',
            backdropFilter: 'blur(14px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 20,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: 'var(--navy)',
              border: '1px solid rgba(196,154,42,0.3)',
              borderRadius: 12,
              padding: 'clamp(32px, 5vw, 52px) clamp(24px, 5vw, 44px)',
              maxWidth: 540, width: '100%',
              textAlign: 'center',
              boxShadow: '0 40px 120px rgba(0,0,0,0.65)',
              position: 'relative',
            }}
          >
            {/* Gold top accent */}
            <div style={{
              position: 'absolute', top: 0, left: '10%', right: '10%', height: 2,
              background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
              borderRadius: 2,
            }} />

            {/* Logo */}
            <img
              src="/Logo oki.png"
              alt="OKI WAY"
              style={{ height: 44, marginBottom: 28, display: 'block', margin: '0 auto 28px' }}
            />

            {/* Eyebrow */}
            <div style={{
              fontSize: 9, fontWeight: 700, letterSpacing: 5, textTransform: 'uppercase',
              color: 'var(--gold)', marginBottom: 14,
            }}>
              Select Region · Alegeți Regiunea · Выберите Регион
            </div>

            <h2 style={{
              fontSize: 'clamp(20px, 3.5vw, 28px)', fontWeight: 900, color: '#fff',
              letterSpacing: -0.5, marginBottom: 10, lineHeight: 1.2,
            }}>
              Where are you located?
            </h2>
            <p style={{
              fontSize: 13, color: 'rgba(255,255,255,0.42)', lineHeight: 1.7, marginBottom: 34,
            }}>
              We have dedicated platforms for Moldova and Romania.<br />
              Choose your region for the best experience.
            </p>

            {/* Options */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 28 }}>
              <GeoOption
                flag="🇲🇩"
                name="Moldova"
                sub="okiway.md"
                note="Versiunea MD · RO · RU · EN"
                onClick={() => choose('md')}
                active={SITE_VARIANT === 'md'}
              />
              <GeoOption
                flag="🇷🇴"
                name="România"
                sub="okiway.ro"
                note="Versiunea RO · EN"
                onClick={() => choose('ro')}
                active={SITE_VARIANT === 'ro'}
              />
            </div>

            <button
              onClick={dismiss}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                fontSize: 11, color: 'rgba(255,255,255,0.22)', fontFamily: 'inherit',
                letterSpacing: 1, transition: 'color 0.3s',
              }}
              onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.55)'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.22)'}
            >
              Continue without selecting
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function GeoOption({ flag, name, sub, note, onClick, active }) {
  const [hov, setHov] = useState(false)
  const highlighted = active || hov
  return (
    <motion.button
      onClick={onClick}
      onHoverStart={() => setHov(true)}
      onHoverEnd={() => setHov(false)}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.97 }}
      style={{
        background: highlighted ? 'rgba(196,154,42,0.1)' : 'rgba(255,255,255,0.03)',
        border: `2px solid ${highlighted ? 'rgba(196,154,42,0.65)' : 'rgba(255,255,255,0.08)'}`,
        borderRadius: 10, padding: '24px 14px 20px',
        cursor: 'pointer', fontFamily: 'inherit',
        transition: 'all 0.3s', textAlign: 'center',
      }}
    >
      <div style={{ fontSize: 38, marginBottom: 10, lineHeight: 1 }}>{flag}</div>
      <div style={{
        fontSize: 17, fontWeight: 900, color: highlighted ? 'var(--gold)' : '#fff',
        marginBottom: 4, transition: 'color 0.3s',
      }}>
        {name}
      </div>
      <div style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.35)', marginBottom: 6 }}>
        {sub}
      </div>
      <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.22)', letterSpacing: 0.5 }}>
        {note}
      </div>
    </motion.button>
  )
}
