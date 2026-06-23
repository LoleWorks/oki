import { useLang } from '../contexts/LangContext'

const DiamondIcon = () => (
  <svg width="6" height="6" viewBox="0 0 6 6" fill="none">
    <path d="M3 0L6 3L3 6L0 3Z" fill="rgba(10,22,40,0.5)"/>
  </svg>
)

export default function Ticker() {
  const { t } = useLang()
  const items = [t.tk1, t.tk2, t.tk3, t.tk4, t.tk5, t.tk6]

  return (
    <div style={{
      background: 'linear-gradient(90deg, var(--gold) 0%, var(--gold-l) 50%, var(--gold) 100%)',
      backgroundSize: '200% auto',
      animation: 'gradientShift 4s ease infinite',
      padding: '12px 0', overflow: 'hidden',
      borderTop: '1px solid rgba(196,154,42,0.4)',
      borderBottom: '1px solid rgba(196,154,42,0.4)',
    }}>
      <div style={{
        display: 'flex',
        animation: 'ticker 28s linear infinite',
        whiteSpace: 'nowrap',
      }}>
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 20,
              padding: '0 32px', fontSize: 10, fontWeight: 800,
              letterSpacing: 3.5, textTransform: 'uppercase',
              color: 'var(--navy)',
            }}
          >
            {item}
            <DiamondIcon />
          </span>
        ))}
      </div>
    </div>
  )
}
