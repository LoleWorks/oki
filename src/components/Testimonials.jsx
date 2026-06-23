import { motion } from "framer-motion"
import { useLang } from "../contexts/LangContext"
import { useReveal } from "./useReveal"
import SectionLabel from "./SectionLabel"

export default function Testimonials() {
  const { t } = useLang()
  const { ref, isInView } = useReveal()
  const items = [
    { text: t.t1t, name: t.t1n, role: t.t1r, initials: "AM", company: "TechImport SRL" },
    { text: t.t2t, name: t.t2n, role: t.t2r, initials: "EN", company: "PharmaMD" },
    { text: t.t3t, name: t.t3n, role: t.t3r, initials: "VP", company: "IndusTrans MD" },
  ]
  return (
    <section id="testimonials" className="testimonials-section" style={{ padding: "110px 70px", background: "#ffffff", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -80, left: -40, fontSize: 320, fontWeight: 900, color: "rgba(196,154,42,0.025)", userSelect: "none", pointerEvents: "none", lineHeight: 1, fontFamily: "Georgia, serif" }}>&ldquo;</div>
      <div style={{ position: "absolute", bottom: -80, right: -40, fontSize: 320, fontWeight: 900, color: "rgba(196,154,42,0.025)", userSelect: "none", pointerEvents: "none", lineHeight: 1, fontFamily: "Georgia, serif", transform: "rotate(180deg)" }}>&ldquo;</div>
      <motion.div ref={ref} initial={{ opacity: 0, y: 44 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} style={{ position: "relative", zIndex: 1 }}>
        <SectionLabel>{t.sl6}</SectionLabel>
        <h2 style={{ fontSize: "clamp(36px, 5vw, 62px)", fontWeight: 900, lineHeight: 0.95, letterSpacing: "-2px", marginBottom: 60, color: "var(--navy)" }}>
          {t.sh6a} <span style={{ color: "var(--gold)" }}>{t.sh6b}</span>
        </h2>
      </motion.div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, position: "relative", zIndex: 1 }} className="testimonials-grid">
        {items.map((item, i) => <TestCard key={i} index={i} item={item} />)}
      </div>
      <style>{`
        .testimonials-section { padding: 110px 70px; }
        @media (max-width: 1100px) { .testimonials-section { padding: 80px 28px !important; } .testimonials-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 640px) { .testimonials-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}

function TestCard({ index, item }) {
  const { ref, isInView } = useReveal()
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 44 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      style={{
        background: "#f8fafc", border: "1px solid rgba(12,74,110,0.09)",
        borderRadius: 10, padding: "40px 34px", position: "relative", overflow: "hidden",
        transition: "all 0.3s",
      }}
      className="test-card"
    >
      <style>{`.test-card:hover { background: rgba(196,154,42,0.07) !important; border-color: rgba(196,154,42,0.30) !important; }`}</style>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, var(--gold), transparent)" }} />
      <div style={{ position: "absolute", bottom: -10, right: 20, fontSize: 120, fontFamily: "Georgia, serif", color: "rgba(196,154,42,0.06)", lineHeight: 1, userSelect: "none" }}>&rdquo;</div>
      <div style={{ display: "flex", gap: 3, marginBottom: 20 }}>
        {[0,1,2,3,4].map(i => (
          <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="var(--gold)">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
        ))}
      </div>
      <p style={{ fontSize: 14, color: "rgba(12,74,110,0.62)", lineHeight: 1.88, fontStyle: "italic", marginBottom: 28, position: "relative", zIndex: 1 }}>{item.text}</p>
      <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
        <div style={{ width: 46, height: 46, borderRadius: "50%", background: "linear-gradient(135deg, var(--gold), var(--gold-l))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800, color: "var(--navy)", flexShrink: 0 }}>{item.initials}</div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)" }}>{item.name}</div>
          <div style={{ fontSize: 11, color: "rgba(12,74,110,0.42)", marginTop: 3 }}>{item.role}</div>
        </div>
      </div>
    </motion.div>
  )
}
