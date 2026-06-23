import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { useLang } from "../contexts/LangContext"
import { useReveal } from "./useReveal"
import SectionLabel from "./SectionLabel"

const stepIcons = [
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" key="a">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
  </svg>,
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" key="b">
    <polygon points="3 11 22 2 13 21 11 13 3 11"/>
  </svg>,
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" key="c">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
  </svg>,
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" key="d">
    <polyline points="20 6 9 17 4 12"/>
  </svg>,
]

function AnimatedLine({ inView }) {
  return (
    <div style={{ position: "absolute", top: 28, left: 0, right: 0, height: 1, background: "rgba(12,74,110,0.1)" }}>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, var(--gold), rgba(196,154,42,0.3))", transformOrigin: "left" }}
      />
    </div>
  )
}

export default function Process() {
  const { t } = useLang()
  const { ref: titleRef, isInView: titleIn } = useReveal()
  const lineRef = useRef(null)
  const lineInView = useInView(lineRef, { once: true, amount: 0.3 })
  const steps = [
    { title: t.p1t, desc: t.p1d },
    { title: t.p2t, desc: t.p2d },
    { title: t.p3t, desc: t.p3d },
    { title: t.p4t, desc: t.p4d },
  ]
  return (
    <section id="process" className="process-section" style={{ padding: "110px 70px", background: "#ffffff", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, rgba(196,154,42,0.06) 1px, transparent 1px)", backgroundSize: "40px 40px", pointerEvents: "none" }} />
      <div style={{ textAlign: "center", maxWidth: 580, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <motion.div ref={titleRef} initial={{ opacity: 0, y: 44 }} animate={titleIn ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <SectionLabel center>{t.sl4}</SectionLabel>
          <h2 style={{ fontSize: "clamp(34px, 4.5vw, 58px)", fontWeight: 900, lineHeight: 0.95, letterSpacing: "-2px", marginBottom: 18, color: "var(--navy)" }}>
            {t.sh4a} <span style={{ color: "var(--gold)" }}>{t.sh4b}</span>
          </h2>
          <p style={{ fontSize: 14, color: "rgba(12,74,110,0.52)", lineHeight: 1.85, marginBottom: 72 }}>{t.sp4}</p>
        </motion.div>
      </div>
      <div style={{ position: "relative", zIndex: 1 }} ref={lineRef}>
        <div className="process-line-container" style={{ position: "relative", height: 0, overflow: "visible" }}>
          <AnimatedLine inView={lineInView} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", position: "relative", zIndex: 1 }} className="process-grid">
          {steps.map(({ title, desc }, i) => (
            <ProcessStep key={i} index={i} icon={stepIcons[i]} title={title} desc={desc} num={String(i+1).padStart(2,"0")} />
          ))}
        </div>
      </div>
      <style>{`
        .process-section { padding: 110px 70px; }
        @media (max-width: 1100px) { .process-section { padding: 80px 28px !important; } .process-grid { grid-template-columns: repeat(2, 1fr) !important; } .process-line-container { display: none; } }
        @media (max-width: 640px) { .process-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}

function ProcessStep({ index, icon, title, desc, num }) {
  const { ref, isInView } = useReveal()
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: index * 0.12 }} whileHover={{ background: "rgba(196,154,42,0.05)" }}
      style={{ padding: "48px 32px", borderRight: index < 3 ? "1px solid rgba(12,74,110,0.09)" : "none", position: "relative", overflow: "hidden", transition: "background 0.3s" }} className="process-step-el"
    >
      <div style={{ position: "absolute", top: 8, right: 18, fontFamily: "Georgia, serif", fontSize: 90, fontWeight: 300, color: "rgba(196,154,42,0.07)", lineHeight: 1, userSelect: "none" }}>{num}</div>
      <motion.div whileHover={{ background: "var(--gold)", borderColor: "var(--gold)", color: "var(--navy)" }}
        style={{ width: 56, height: 56, borderRadius: "50%", border: "1.5px solid rgba(196,154,42,0.35)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 28, color: "var(--navy)", transition: "all 0.3s" }}
      >{icon}</motion.div>
      <div style={{ fontSize: 15, fontWeight: 800, color: "var(--navy)", marginBottom: 10 }}>{title}</div>
      <div style={{ fontSize: 13, color: "rgba(12,74,110,0.52)", lineHeight: 1.75 }}>{desc}</div>
      <style>{`
        @media (max-width: 1100px) { .process-step-el:nth-child(2n) { border-right: none !important; } .process-step-el:nth-child(odd) { border-right: 1px solid rgba(12,74,110,0.09) !important; } }
        @media (max-width: 640px) { .process-step-el { border-right: none !important; border-bottom: 1px solid rgba(12,74,110,0.09) !important; } }
      `}</style>
    </motion.div>
  )
}
