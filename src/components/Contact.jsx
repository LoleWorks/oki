import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLang } from '../contexts/LangContext'
import { useReveal } from './useReveal'
import SectionLabel from './SectionLabel'
import { CONTACT_INFO, FORM_ENDPOINT } from '../config/siteConfig'

const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 5.72 5.72l.97-.97a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.28 16l.64.92z"/>
  </svg>
)
const EmailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
)
const ClockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
)

export default function Contact() {
  const { t } = useLang()
  const { ref, isInView } = useReveal()
  const [submitted, setSubmitted] = useState(false)

  const contactItems = [
    { icon: PhoneIcon, label: t[CONTACT_INFO.phoneLabel], value: CONTACT_INFO.phone.value, href: CONTACT_INFO.phone.href },
    { icon: EmailIcon, label: t.cl3, value: CONTACT_INFO.email.value, href: CONTACT_INFO.email.href },
    { icon: ClockIcon, label: t.cl5, value: t.cv5 },
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (FORM_ENDPOINT) {
      const data = new FormData(e.target)
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) return
    }
    setSubmitted(true)
    e.target.reset()
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contact" style={{ padding: '100px 60px', background: 'var(--cream)' }} className="section-pad contact-section">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 72, alignItems: 'start' }} className="contact-grid">
        {/* Left */}
        <div>
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 44 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <SectionLabel>{t.sl7}</SectionLabel>
            <h2 style={{
              fontSize: 'clamp(34px, 4.5vw, 56px)', fontWeight: 900, lineHeight: 1,
              letterSpacing: '-1.5px', marginBottom: 16, color: 'var(--navy)',
            }}>
              {t.sh7a}<br /><span style={{ color: 'var(--gold)' }}>{t.sh7b}</span>
            </h2>
            <p style={{ fontSize: 15, color: 'var(--text-m)', lineHeight: 1.82, maxWidth: 520, marginBottom: 38 }}>
              {t.sp7}
            </p>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            {contactItems.map(({ icon: Icon, label, value, href, external }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.6 }}
                whileHover={{ x: 5, borderColor: 'rgba(196,154,42,0.4)' }}
                style={{
                  display: 'flex', gap: 15, alignItems: 'flex-start',
                  padding: '17px 19px', background: '#fff', borderRadius: 4,
                  border: '1px solid rgba(0,0,0,0.06)', transition: 'all 0.3s',
                }}
              >
                <div style={{
                  width: 40, height: 40, flexShrink: 0, background: 'var(--gold)',
                  borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon />
                </div>
                <div>
                  <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 4 }}>
                    {label}
                  </div>
                  {href ? (
                    <a
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      style={{ fontSize: 13, fontWeight: 600, color: 'var(--navy)', display: 'block', transition: 'color 0.3s' }}
                      onMouseEnter={e => e.target.style.color = 'var(--gold)'}
                      onMouseLeave={e => e.target.style.color = 'var(--navy)'}
                    >
                      {value}
                    </a>
                  ) : (
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--navy)' }}>{value}</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 44 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="contact-form-inner"
          style={{ background: '#fff', borderRadius: 6, padding: '46px 42px', border: '1px solid rgba(12,74,110,0.1)', boxShadow: '0 4px 40px rgba(12,74,110,0.08)' }}
        >
          <div style={{ fontSize: 26, fontWeight: 900, color: 'var(--navy)', letterSpacing: -0.5, marginBottom: 5 }}>{t.cft}</div>
          <div style={{ fontSize: 12, color: 'rgba(12,74,110,0.45)', marginBottom: 28 }}>{t.cfs}</div>

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 11 }} className="form-row">
              <FormGroup label={t.fn}><input name="name" type="text" placeholder="Ion Popescu" /></FormGroup>
              <FormGroup label={t.fp}><input name="phone" type="tel" placeholder="+373..." /></FormGroup>
            </div>
            <FormGroup label={t.fe}><input name="email" type="email" placeholder="ion@firma.md" /></FormGroup>
            <FormGroup label={t.fd}>
              <textarea name="message" rows="4" placeholder="Ruta, greutate, tip marfa, conditii speciale..." />
            </FormGroup>

            <motion.button
              type="submit"
              whileHover={!submitted ? { y: -2, boxShadow: '0 12px 36px rgba(196,154,42,0.35)' } : {}}
              style={{
                width: '100%', padding: 15,
                background: submitted ? '#22c55e' : 'var(--gold)',
                color: submitted ? '#fff' : 'var(--navy)',
                border: `2px solid ${submitted ? '#22c55e' : 'var(--gold)'}`,
                borderRadius: 3, fontSize: 10, fontWeight: 800, letterSpacing: 3,
                textTransform: 'uppercase', cursor: 'pointer', fontFamily: 'inherit',
                transition: 'all 0.3s',
              }}
            >
              {submitted ? t.thanks : t.fsbm}
            </motion.button>
          </form>
        </motion.div>
      </div>

      <style>{`
        .contact-grid { }
        .contact-section { padding: 100px 60px; }
        @media (max-width: 1100px) {
          .contact-section { padding: 80px 28px !important; }
        }
        @media (max-width: 640px) {
          .contact-section { padding: 60px 20px !important; }
        }
        @media (max-width: 1100px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .form-row { grid-template-columns: 1fr !important; }
          .contact-form-inner { padding: 32px 28px !important; }
        }
        @media (max-width: 480px) {
          .contact-form-inner { padding: 24px 16px !important; }
        }
        input, select, textarea {
          width: 100%; padding: 11px 14px;
          background: #f8fafc;
          border: 1px solid rgba(12,74,110,0.15);
          border-radius: 3px; font-size: 13px;
          font-family: inherit; color: var(--navy);
          transition: all 0.3s; outline: none;
          resize: vertical;
        }
        input::placeholder, textarea::placeholder { color: rgba(12,74,110,0.3); }
        input:focus, select:focus, textarea:focus {
          border-color: var(--gold);
          background: rgba(196,154,42,0.05);
          box-shadow: 0 0 0 3px rgba(196,154,42,0.12);
        }
        select option { background: #fff; color: var(--navy); }
      `}</style>
    </section>
  )
}

function FormGroup({ label, children }) {
  return (
    <div style={{ marginBottom: 13 }}>
      <label style={{
        display: 'block', fontSize: 9, fontWeight: 700, letterSpacing: '2.5px',
        textTransform: 'uppercase', color: 'rgba(12,74,110,0.45)', marginBottom: 6,
      }}>
        {label}
      </label>
      {children}
    </div>
  )
}
