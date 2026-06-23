import { motion } from 'framer-motion'
import { useLang } from '../contexts/LangContext'
import { CONTACT_INFO } from '../config/siteConfig'

const PlaneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="#0D1728">
    <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/>
  </svg>
)

export default function Footer() {
  const { t, lang } = useLang()

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer style={{
      background: 'var(--navy)',
      borderTop: '1px solid rgba(196,154,42,0.12)',
      padding: '60px 60px 30px',
    }} className="footer-pad">
      <div style={{
        display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 52, marginBottom: 48,
      }} className="footer-grid">
        {/* Brand */}
        <div>
          <div style={{ marginBottom: 0 }}>
            <img src="/Logo oki.png" alt="Oki Way Logistics" style={{ height: 52, width: 'auto', display: 'block' }} />
          </div>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.36)', lineHeight: 1.8, marginTop: 18 }}>
            {t.fdesc}
          </p>
        </div>

        {/* Services */}
        <div>
          <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 18 }}>
            {t.fc1}
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 9 }}>
            {[t.s1t, t.s2t, t.s3t, t.s4t, t.s5t].map((item, i) => (
              <li key={i}>
                <a
                  href="#services"
                  onClick={(e) => { e.preventDefault(); scrollTo('#services') }}
                  style={{ fontSize: 12, color: 'rgba(255,255,255,0.36)', transition: 'color 0.3s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--gold)'}
                  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.36)'}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 18 }}>
            {t.fc2}
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 9 }}>
            {[
              { label: t.nav_w, href: '#why' },
              { label: t.nav_f, href: '#fleet' },
              { label: t.nav_r, href: '#routes' },
              { label: t.nav_t, href: '#testimonials' },
            ].map(({ label, href }, i) => (
              <li key={i}>
                <a
                  href={href}
                  onClick={(e) => { e.preventDefault(); scrollTo(href) }}
                  style={{ fontSize: 12, color: 'rgba(255,255,255,0.36)', transition: 'color 0.3s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--gold)'}
                  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.36)'}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 18 }}>
            {t.fc3}
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 9 }}>
            {[
              { label: CONTACT_INFO.phone.value, href: CONTACT_INFO.phone.href },
              { label: CONTACT_INFO.email.value, href: CONTACT_INFO.email.href },
              { label: 'okilogistics.com', href: 'https://okilogistics.com', external: true },
            ].map(({ label, href, external }, i) => (
              <li key={i}>
                <a
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  style={{ fontSize: 12, color: 'rgba(255,255,255,0.36)', transition: 'color 0.3s', wordBreak: 'break-all' }}
                  onMouseEnter={e => e.target.style.color = 'var(--gold)'}
                  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.36)'}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.06)',
        fontSize: 11, color: 'rgba(255,255,255,0.22)',
      }} className="footer-bottom">
        <span>&copy; 2025 OKI WAY Logistics. {t.fright}</span>
        <span>{t.freg}</span>
      </div>

      <style>{`
        .footer-pad { padding: 60px 60px 30px; }
        .footer-grid { }
        @media (max-width: 1100px) {
          .footer-pad { padding: 52px 28px 26px !important; }
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 640px) {
          .footer-grid { grid-template-columns: 1fr !important; }
          .footer-bottom { flex-direction: column !important; gap: 8px !important; text-align: center !important; }
        }
      `}</style>
    </footer>
  )
}
