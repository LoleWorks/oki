import Footer from '../components/Footer'
import PageHero from '../components/PageHero'
import Fleet from '../components/Fleet'
import CloudDivider from '../components/CloudDivider'
import { motion } from 'framer-motion'
import { useReveal } from '../components/useReveal'
import { usePageTransition } from '../contexts/TransitionContext'
import { useLang } from '../contexts/LangContext'
import { SITE_VARIANT } from '../config/siteConfig'
import { getFlotaContent } from '../data/pageContent/flota'
import {
  TrustBar, SectionHeader, ImageTextBlock,
  FAQSection, CertBadges, HighlightGrid, CTABanner, CompareTable,
} from '../components/PageSections'

const SPEC_DATA = [
  {
    aircraft: 'Boeing 747-8F',
    reg: '4K-BCG',
    capacity: '140 t',
    volume: '858 m³',
    range: '8,130 km',
    speed: '988 km/h',
    engines: '4 × GEnx-2B67',
    noseLoader: true,
    mainDeck: '34 palete 96×125"',
    lowerDeck: '32 LD3 + bulk',
  },
  {
    aircraft: 'Boeing 767-300F',
    reg: '4K-SW808',
    capacity: '55 t',
    volume: '385 m³',
    range: '6,025 km',
    speed: '851 km/h',
    engines: '2 × CF6-80C2',
    noseLoader: false,
    mainDeck: '24 palete 96×125"',
    lowerDeck: '20 LD3',
  },
  {
    aircraft: 'Boeing 777F',
    reg: '4K-SW888',
    capacity: '103 t',
    volume: '653 m³',
    range: '9,200 km',
    speed: '905 km/h',
    engines: '2 × GE90-110B1',
    noseLoader: false,
    mainDeck: '27 palete 96×125"',
    lowerDeck: '38 LD3',
  },
]

function SpecCard({ plane, specData, index, labels }) {
  const { ref, isInView } = useReveal()
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: index * 0.12 }}
      style={{ background: '#fff', border: '1px solid rgba(12,74,110,0.09)', borderRadius: 6, padding: '28px 24px' }}
    >
      <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 6 }}>
        Silk Way West Airlines · {specData.reg}
      </div>
      <h2 style={{ fontSize: 22, fontWeight: 900, color: 'var(--navy)', letterSpacing: -0.5, marginBottom: 20 }}>{specData.aircraft}</h2>
      {[
        [labels.capacity, specData.capacity],
        [labels.volume, specData.volume],
        [labels.range, specData.range],
        [labels.speed, specData.speed],
        [labels.engines, specData.engines],
        [labels.mainDeck, specData.mainDeck],
        [labels.lowerDeck, specData.lowerDeck],
        [labels.noseLoader, specData.noseLoader ? labels.noseYes : labels.noseNo],
      ].map(([label, value]) => (
        <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid rgba(12,74,110,0.07)' }}>
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 1.5, textTransform: 'uppercase', color: 'rgba(12,74,110,0.45)' }}>{label}</span>
          <span style={{ fontSize: 13, fontWeight: 800, color: 'var(--navy)' }}>{value}</span>
        </div>
      ))}
      <div style={{ marginTop: 18 }}>
        {plane.highlights.map(h => (
          <div key={h} style={{ fontSize: 12, color: 'rgba(12,74,110,0.6)', padding: '5px 0', display: 'flex', gap: 8 }}>
            <span style={{ color: 'var(--gold)', flexShrink: 0 }}>→</span> {h}
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default function FlotaPage() {
  const { transitionTo } = usePageTransition()
  const { lang } = useLang()
  const c = getFlotaContent(lang, SITE_VARIANT)

  return (
    <>
      <PageHero
        label={c.hero.label}
        title={c.hero.title}
        titleGold={c.hero.titleGold}
        subtitle={c.hero.subtitle}
        seoTitle={c.hero.seoTitle}
      />

      <TrustBar stats={c.trust} />

      {/* Fleet photos */}
      <Fleet />

      {/* Tech specs */}
      <section style={{ background: '#fff', padding: '80px 70px' }} className="section-pad-h">
        <SectionHeader
          label={c.specsSection.label}
          title={c.specsSection.title}
          titleGold={c.specsSection.titleGold}
          subtitle={c.specsSection.subtitle}
          center
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }} className="spec-grid">
          {c.specs.map((plane, i) => (
            <SpecCard key={i} plane={plane} specData={SPEC_DATA[i]} index={i} labels={c.specsSection.labels} />
          ))}
        </div>
        <style>{`.spec-grid { grid-template-columns: repeat(3,1fr); } @media (max-width: 900px) { .spec-grid { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      {/* Silk Way partnership */}
      <section style={{ background: 'var(--cream)', padding: '80px 70px' }} className="section-pad-h">
        <ImageTextBlock
          img="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&auto=format&fit=crop&q=80"
          imgAlt={c.partnershipSection.imgAlt}
          label={c.partnershipSection.label}
          title={c.partnershipSection.title}
          paragraphs={c.partnershipSection.paragraphs}
        />
      </section>

      {/* Cargo types per aircraft */}
      <section style={{ background: '#fff', padding: '80px 70px' }} className="section-pad-h">
        <SectionHeader
          label={c.compatibilitySection.label}
          title={c.compatibilitySection.title}
          titleGold={c.compatibilitySection.titleGold}
          subtitle={c.compatibilitySection.subtitle}
        />
        <CompareTable
          headers={c.compatibilitySection.headers}
          rows={c.compatibilitySection.rows}
        />
        <p style={{ fontSize: 12, color: 'rgba(12,74,110,0.4)', marginTop: 12, fontStyle: 'italic' }}>{c.compatibilitySection.legend}</p>
      </section>

      {/* Safety section */}
      <section style={{ background: 'var(--cream)', padding: '80px 70px' }} className="section-pad-h">
        <ImageTextBlock
          img="https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=800&auto=format&fit=crop&q=80"
          imgAlt={c.safetySection.imgAlt}
          label={c.safetySection.label}
          title={c.safetySection.title}
          reverse
          paragraphs={c.safetySection.paragraphs}
        />
      </section>

      {/* Certifications */}
      <section style={{ background: '#fff', padding: '60px 70px' }} className="section-pad-h">
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <SectionHeader label={c.certsSection.label} title={c.certsSection.title} center />
          <CertBadges items={c.certs} />
        </div>
      </section>

      <section style={{ background: 'var(--cream)', padding: '80px 70px' }} className="section-pad-h">
        <SectionHeader
          label={c.capacitySection.label}
          title={c.capacitySection.title}
          titleGold={c.capacitySection.titleGold}
          subtitle={c.capacitySection.subtitle}
        />
        <HighlightGrid items={c.capacitySection.items} />
      </section>

      <FAQSection
        title={c.faqTitle}
        items={c.faqItems}
        bg="#fff"
      />

      <CTABanner
        title={c.cta.title}
        subtitle={c.cta.subtitle}
        btnText={c.cta.btnText}
        onBtn={() => transitionTo('/contact')}
      />

      <CloudDivider bgColor="var(--navy)" fill="var(--navy)" fillTo="#0C4A6E" flip />
      <Footer />

      <style>{`
        .section-pad-h { padding-left: 70px; padding-right: 70px; }
        @media (max-width: 1100px) { .section-pad-h { padding-left: 28px !important; padding-right: 28px !important; } }
      `}</style>
    </>
  )
}
