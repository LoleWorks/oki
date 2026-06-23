import { motion } from 'framer-motion'

export default function SectionLabel({ children, light, center }) {
  return (
    <motion.div
      style={{
        fontSize: 10, fontWeight: 700, letterSpacing: 5, color: 'var(--gold)',
        textTransform: 'uppercase', marginBottom: 14,
        display: 'flex', alignItems: 'center', gap: 12,
        justifyContent: center ? 'center' : 'flex-start',
      }}
    >
      <span style={{ width: 26, height: 1, background: 'var(--gold)', display: 'block' }} />
      {children}
    </motion.div>
  )
}
