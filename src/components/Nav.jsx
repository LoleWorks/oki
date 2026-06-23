import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { useLang } from '../contexts/LangContext'
import { usePageTransition } from '../contexts/TransitionContext'

const PlaneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="#0D1728">
    <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/>
  </svg>
)

export default function Nav() {
  const { lang, setLang, t, availableLangs } = useLang()
  const { transitionTo } = usePageTransition()
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [scrolled, setScrolled] = useState(!isHome)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (!isHome) { setScrolled(true); return }
    setScrolled(window.scrollY > 60)
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  const navLinks = [
    { label: t.nav_s, page: '/servicii' },
    { label: t.nav_f, page: '/flota' },
    { label: t.nav_r, page: '/rute' },
    { label: t.nav_b, page: '/blog' },
    { label: t.nav_w, anchor: '#why' },
    { label: t.nav_t, anchor: '#testimonials' },
  ]

  const handleNavLink = (link) => {
    setMobileOpen(false)
    if (link.page) {
      transitionTo(link.page)
    } else {
      if (isHome) {
        const el = document.querySelector(link.anchor)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      } else {
        transitionTo('/' + link.anchor)
      }
    }
  }

  return (
    <>
      <motion.nav
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 900,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: scrolled ? '12px 70px' : '22px 70px',
          background: scrolled ? 'rgba(255,255,255,0.97)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(12,74,110,0.12)' : '1px solid transparent',
          transition: 'all 0.4s ease',
        }}
      >
        {/* Logo */}
        <a
          href="/"
          onClick={(e) => { e.preventDefault(); isHome ? window.scrollTo({ top: 0, behavior: 'smooth' }) : transitionTo('/') }}
          style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', cursor: 'pointer' }}
        >
          <img
            src="/Logo oki.png"
            alt="Oki Way Logistics"
            style={{ height: 52, width: 'auto', display: 'block' }}
          />
        </a>

        {/* Desktop links */}
        <ul style={{ display: 'flex', gap: 32, listStyle: 'none', margin: 0 }} className="nav-desktop-links">
          {navLinks.map((link) => (
            <li key={link.label}>
              <NavLink onClick={() => handleNavLink(link)} scrolled={scrolled}>{link.label}</NavLink>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex', gap: 4 }}>
            {availableLangs.map((l) => (
              <motion.button
                key={l}
                onClick={() => setLang(l)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  background: lang === l ? 'var(--gold)' : 'transparent',
                  border: `1px solid ${lang === l ? 'var(--gold)' : 'rgba(196,154,42,0.35)'}`,
                  color: lang === l ? 'var(--navy)' : (scrolled ? 'rgba(12,74,110,0.6)' : 'rgba(255,255,255,0.5)'),
                  padding: '5px 11px', borderRadius: 2, fontSize: 10, fontWeight: 700,
                  letterSpacing: '1.5px', cursor: 'pointer', fontFamily: 'inherit',
                  textTransform: 'uppercase', transition: 'all 0.3s',
                }}
              >
                {l.toUpperCase()}
              </motion.button>
            ))}
          </div>
          <motion.a
            href="/contact"
            onClick={(e) => { e.preventDefault(); transitionTo('/contact') }}
            whileHover={{ background: 'transparent', color: 'var(--gold)' }}
            style={{
              background: 'var(--gold)', color: 'var(--navy)', padding: '10px 24px',
              borderRadius: 2, fontSize: 10, fontWeight: 800, letterSpacing: '2.5px',
              textTransform: 'uppercase', border: '2px solid var(--gold)', transition: 'all 0.3s',
              display: 'none',
            }}
            className="nav-cta"
          >
            {t.nav_q}
          </motion.a>
          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            style={{
              display: 'none', flexDirection: 'column', gap: 5, cursor: 'pointer',
              background: 'none', border: 'none', padding: 4,
            }}
            className="hamburger"
            aria-label="Menu"
          >
            <span style={{ display: 'block', width: 24, height: 2, background: scrolled ? 'var(--navy)' : '#fff', transition: 'background 0.4s' }} />
            <span style={{ display: 'block', width: 24, height: 2, background: scrolled ? 'var(--navy)' : '#fff', transition: 'background 0.4s' }} />
            <span style={{ display: 'block', width: 24, height: 2, background: scrolled ? 'var(--navy)' : '#fff', transition: 'background 0.4s' }} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 950,
              background: 'var(--navy)', display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: 28,
            }}
          >
            <button
              onClick={() => setMobileOpen(false)}
              style={{
                position: 'absolute', top: 20, right: 30, background: 'none',
                border: 'none', color: '#fff', fontSize: 28, cursor: 'pointer',
              }}
            >
              ✕
            </button>
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href="#"
                onClick={(e) => { e.preventDefault(); handleNavLink(link) }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                style={{ fontSize: 32, fontWeight: 900, color: '#fff', letterSpacing: 2, textTransform: 'uppercase' }}
                whileHover={{ color: 'var(--gold)' }}
              >
                {link.label}
              </motion.a>
            ))}
            <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
              {availableLangs.map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  style={{
                    background: lang === l ? 'var(--gold)' : 'transparent',
                    border: `1px solid ${lang === l ? 'var(--gold)' : 'rgba(196,154,42,0.35)'}`,
                    color: lang === l ? 'var(--navy)' : 'rgba(255,255,255,0.5)',
                    padding: '8px 16px', borderRadius: 2, fontSize: 11, fontWeight: 700,
                    cursor: 'pointer', fontFamily: 'inherit', textTransform: 'uppercase',
                  }}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 1100px) {
          .nav-desktop-links { display: none !important; }
          .nav-cta { display: none !important; }
          .hamburger { display: flex !important; }
        }
        @media (min-width: 1101px) {
          .nav-cta { display: inline-block !important; }
        }
        nav { padding-left: 60px !important; padding-right: 60px !important; }
        @media (max-width: 1100px) {
          nav { padding-left: 28px !important; padding-right: 28px !important; }
        }
      `}</style>
    </>
  )
}

function NavLink({ onClick, children, scrolled }) {
  const [hovered, setHovered] = useState(false)
  return (
    <a
      href="#"
      onClick={(e) => { e.preventDefault(); onClick() }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        color: hovered ? 'var(--gold)' : (scrolled ? 'var(--navy)' : 'rgba(255,255,255,0.65)'),
        fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase',
        position: 'relative', transition: 'color 0.3s', display: 'inline-block',
      }}
    >
      {children}
      <span style={{
        position: 'absolute', bottom: -5, left: 0, right: 0, height: 1,
        background: 'var(--gold)',
        transform: hovered ? 'scaleX(1)' : 'scaleX(0)',
        transformOrigin: 'left',
        transition: 'transform 0.3s',
      }} />
    </a>
  )
}
