import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReveal } from './useReveal'

/* ─── Trust/stat bar ─── */
export function TrustBar({ stats }) {
  return (
    <div style={{
      background: 'var(--navy)',
      display: 'flex', flexWrap: 'wrap',
      justifyContent: 'center', gap: 0,
    }}>
      {stats.map(({ num, label }, i) => (
        <div key={i} style={{
          flex: '1 1 160px', padding: '28px 24px',
          textAlign: 'center',
          borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
        }}>
          <div style={{ fontSize: 32, fontWeight: 900, color: 'var(--gold)', letterSpacing: -1 }}>{num}</div>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2.5, textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', marginTop: 4 }}>{label}</div>
        </div>
      ))}
    </div>
  )
}

/* ─── Section header ─── */
export function SectionHeader({ label, title, titleGold, subtitle, center = false }) {
  const { ref, isInView } = useReveal()
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 32 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
      style={{ textAlign: center ? 'center' : 'left', maxWidth: center ? 680 : 760, margin: center ? '0 auto' : undefined, marginBottom: 48 }}
    >
      {label && (
        <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 14 }}>
          {label}
        </div>
      )}
      <h2 style={{ fontSize: 'clamp(28px,4vw,46px)', fontWeight: 900, color: 'var(--navy)', letterSpacing: -1.5, lineHeight: 1, marginBottom: 16 }}>
        {title} {titleGold && <span style={{ color: 'var(--gold)' }}>{titleGold}</span>}
      </h2>
      {subtitle && <p style={{ fontSize: 15, color: 'rgba(12,74,110,0.6)', lineHeight: 1.85 }}>{subtitle}</p>}
    </motion.div>
  )
}

/* ─── Image + text block ─── */
export function ImageTextBlock({ img, imgAlt, title, paragraphs, reverse = false, label }) {
  const { ref, isInView } = useReveal()
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 56, alignItems: 'center',
        flexDirection: reverse ? 'row-reverse' : 'row',
      }}
      className={`img-text-block ${reverse ? 'reverse' : ''}`}
    >
      <div style={{ order: reverse ? 1 : 0 }}>
        <img src={img} alt={imgAlt} loading="lazy"
          style={{ width: '100%', borderRadius: 6, objectFit: 'cover', aspectRatio: '4/3', display: 'block' }}
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=800&auto=format&fit=crop&q=80' }}
        />
      </div>
      <div style={{ order: reverse ? 0 : 1 }}>
        {label && <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 14 }}>{label}</div>}
        <h3 style={{ fontSize: 'clamp(22px,3vw,32px)', fontWeight: 900, color: 'var(--navy)', letterSpacing: -0.8, lineHeight: 1.1, marginBottom: 20 }}>{title}</h3>
        {paragraphs.map((p, i) => (
          <p key={i} style={{ fontSize: 14, color: 'rgba(12,74,110,0.65)', lineHeight: 1.9, marginBottom: 14 }}>{p}</p>
        ))}
      </div>
      <style>{`
        .img-text-block { grid-template-columns: 1fr 1fr; }
        @media (max-width: 768px) {
          .img-text-block { grid-template-columns: 1fr !important; }
          .img-text-block > div { order: unset !important; }
        }
      `}</style>
    </motion.div>
  )
}

/* ─── FAQ accordion ─── */
function FAQItem({ q, a, index }) {
  const [open, setOpen] = useState(false)
  const { ref, isInView } = useReveal()
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: index * 0.05 }}
      style={{ borderBottom: '1px solid rgba(12,74,110,0.09)' }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '20px 0', background: 'none', border: 'none', cursor: 'pointer',
          textAlign: 'left', gap: 16,
        }}
      >
        <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--navy)', lineHeight: 1.4 }}>{q}</span>
        <span style={{
          flexShrink: 0, width: 24, height: 24, borderRadius: '50%',
          background: open ? 'var(--gold)' : 'rgba(196,154,42,0.12)',
          border: '1px solid rgba(196,154,42,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 14, color: open ? 'var(--navy)' : 'var(--gold)',
          transition: 'all 0.3s', transform: open ? 'rotate(45deg)' : 'none',
        }}>+</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{ fontSize: 14, color: 'rgba(12,74,110,0.65)', lineHeight: 1.9, paddingBottom: 20 }}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function FAQSection({ title = 'Întrebări Frecvente', items, bg = '#fff' }) {
  return (
    <section style={{ background: bg, padding: '80px 70px' }} className="section-pad-h">
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <SectionHeader label="FAQ" title={title} center />
        <div>
          {items.map((item, i) => <FAQItem key={i} q={item.q} a={item.a} index={i} />)}
        </div>
      </div>
    </section>
  )
}

/* ─── Certification / trust badge row ─── */
export function CertBadges({ items }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 32 }}>
      {items.map((item, i) => (
        <div key={i} style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '8px 16px', borderRadius: 3,
          background: 'rgba(196,154,42,0.06)',
          border: '1px solid rgba(196,154,42,0.2)',
        }}>
          <span style={{ fontSize: 16 }}>{item.icon}</span>
          <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: 'var(--gold)' }}>{item.label}</span>
        </div>
      ))}
    </div>
  )
}

/* ─── Highlight card grid ─── */
function HighlightCard({ item, index }) {
  const { ref, isInView } = useReveal()
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      style={{
        padding: '24px 20px', borderRadius: 6,
        background: '#fff', border: '1px solid rgba(12,74,110,0.09)',
      }}
    >
      <div style={{ fontSize: 28, marginBottom: 12 }}>{item.icon}</div>
      <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--navy)', marginBottom: 8 }}>{item.title}</div>
      <div style={{ fontSize: 13, color: 'rgba(12,74,110,0.6)', lineHeight: 1.75 }}>{item.desc}</div>
    </motion.div>
  )
}

export function HighlightGrid({ items }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: 16, marginTop: 40,
    }}>
      {items.map((item, i) => <HighlightCard key={i} item={item} index={i} />)}
    </div>
  )
}

/* ─── CTA Banner ─── */
export function CTABanner({ title, subtitle, btnText, onBtn }) {
  return (
    <section style={{
      background: 'var(--navy)',
      padding: '72px 70px',
      textAlign: 'center',
      position: 'relative', overflow: 'hidden',
    }} className="section-pad-h">
      <div style={{
        position: 'absolute', top: -80, left: '50%', transform: 'translateX(-50%)',
        width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(196,154,42,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 640, margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(28px,4vw,44px)', fontWeight: 900, color: '#fff', letterSpacing: -1, marginBottom: 16 }}>{title}</h2>
        <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', lineHeight: 1.8, marginBottom: 32 }}>{subtitle}</p>
        <motion.button
          onClick={onBtn}
          whileHover={{ y: -2, boxShadow: '0 12px 36px rgba(196,154,42,0.4)' }}
          style={{
            background: 'var(--gold)', color: 'var(--navy)',
            border: '2px solid var(--gold)', padding: '14px 36px',
            borderRadius: 3, fontSize: 10, fontWeight: 800,
            letterSpacing: 3, textTransform: 'uppercase',
            cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.3s',
          }}
        >{btnText}</motion.button>
      </div>
    </section>
  )
}

/* ─── Comparison table ─── */
export function CompareTable({ headers, rows }) {
  return (
    <div style={{ overflowX: 'auto', marginTop: 40 }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', border: '1px solid rgba(12,74,110,0.09)', borderRadius: 6, overflow: 'hidden' }}>
        <thead>
          <tr style={{ background: 'var(--navy)' }}>
            {headers.map((h, i) => (
              <th key={i} style={{ padding: '14px 20px', textAlign: i === 0 ? 'left' : 'center', fontSize: 9, fontWeight: 700, letterSpacing: 2.5, textTransform: 'uppercase', color: 'var(--gold)' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} style={{ borderBottom: '1px solid rgba(12,74,110,0.08)', background: i % 2 === 0 ? '#fff' : 'rgba(12,74,110,0.02)' }}>
              {row.map((cell, j) => (
                <td key={j} style={{ padding: '14px 20px', textAlign: j === 0 ? 'left' : 'center', fontSize: 13, color: j === 0 ? 'var(--navy)' : 'rgba(12,74,110,0.65)', fontWeight: j === 0 ? 700 : 400 }}>
                  {cell === '✓' ? <span style={{ color: '#22c55e', fontWeight: 800 }}>✓</span> :
                   cell === '✗' ? <span style={{ color: '#ef4444' }}>✗</span> :
                   cell === '◑' ? <span style={{ color: 'var(--gold)' }}>◑</span> : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
