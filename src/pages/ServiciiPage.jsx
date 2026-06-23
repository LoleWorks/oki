import { motion } from 'framer-motion'
import { Plane, Package, FileCheck, Thermometer, Package2, Zap } from 'lucide-react'
import Footer from '../components/Footer'
import PageHero from '../components/PageHero'
import Process from '../components/Process'
import CloudDivider from '../components/CloudDivider'
import { useReveal } from '../components/useReveal'
import { usePageTransition } from '../contexts/TransitionContext'
import { useLang } from '../contexts/LangContext'
import { SITE_VARIANT } from '../config/siteConfig'
import { getServiciiContent } from '../data/pageContent/servicii'
import {
  TrustBar, SectionHeader, ImageTextBlock,
  FAQSection, CertBadges, HighlightGrid, CTABanner, CompareTable,
} from '../components/PageSections'

const SERVICE_ICONS = {
  '✈': Plane,
  '📦': Package,
  '🛃': FileCheck,
  '❄': Thermometer,
  '🏗': Package2,
  '🛩': Zap,
}

function ServiceCard({ item, index }) {
  const { ref, isInView } = useReveal()
  const Icon = SERVICE_ICONS[item.icon] || Plane
  return (
    <motion.article ref={ref}
      initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      style={{ background: '#fff', border: '1px solid rgba(12,74,110,0.09)', borderRadius: 6, padding: '32px 28px' }}
    >
      <div style={{ marginBottom: 16, color: 'var(--gold)' }}><Icon size={32} strokeWidth={1.5} /></div>
      <h2 style={{ fontSize: 17, fontWeight: 800, color: 'var(--navy)', letterSpacing: -0.4, marginBottom: 12 }}>{item.title}</h2>
      <p style={{ fontSize: 13, color: 'rgba(12,74,110,0.6)', lineHeight: 1.85, marginBottom: 16 }}>{item.desc}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {item.keywords.map(k => (
          <span key={k} style={{ fontSize: 9, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', padding: '4px 10px', background: 'rgba(196,154,42,0.08)', border: '1px solid rgba(196,154,42,0.2)', borderRadius: 2, color: 'var(--gold)' }}>{k}</span>
        ))}
      </div>
    </motion.article>
  )
}

const INDUSTRY_IMGS = [
  'https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=700&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=700&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=700&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1506617564039-2f3b650b7010?w=700&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=700&auto=format&fit=crop&q=80',
]

const CERT_BADGES = [
  { icon: '🛡', label: 'IATA Certified Agent' },
  { icon: '❄', label: 'GDP Compliant' },
  { icon: '✈', label: 'Silk Way Partner' },
  { icon: '🔒', label: 'Cargo Insurance' },
  { icon: '📡', label: 'Real-Time Tracking' },
]

export default function ServiciiPage() {
  const { transitionTo } = usePageTransition()
  const { lang } = useLang()
  const c = getServiciiContent(lang, SITE_VARIANT)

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

      {/* Service cards */}
      <section style={{ background: 'var(--cream)', padding: '80px 70px' }} className="section-pad-h">
        <SectionHeader
          label={c.servicesSection.label}
          title={c.servicesSection.title}
          titleGold={c.servicesSection.titleGold}
          subtitle={c.servicesSection.subtitle}
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }} className="services-detail-grid">
          {c.services.map((item, i) => <ServiceCard key={i} item={item} index={i} />)}
        </div>
      </section>

      {/* De ce transport aerian */}
      <section style={{ background: '#fff', padding: '80px 70px' }} className="section-pad-h">
        <SectionHeader
          label={c.whyAirSection.label}
          title={c.whyAirSection.title}
          titleGold={c.whyAirSection.titleGold}
          subtitle={c.whyAirSection.subtitle}
        />
        <CompareTable
          headers={c.compareHeaders}
          rows={c.compareRows}
        />
        <div style={{ marginTop: 40, padding: '28px 32px', background: 'rgba(196,154,42,0.06)', border: '1px solid rgba(196,154,42,0.2)', borderRadius: 6 }}>
          <p style={{ fontSize: 14, color: 'rgba(12,74,110,0.7)', lineHeight: 1.9 }}>
            {c.compareNote}
          </p>
        </div>
      </section>

      {/* Industries */}
      <section style={{ background: 'var(--cream)', padding: '80px 70px' }} className="section-pad-h">
        <SectionHeader
          label={c.industriesSection.label}
          title={c.industriesSection.title}
          titleGold={c.industriesSection.titleGold}
          subtitle={c.industriesSection.subtitle}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 80 }}>
          {c.industries.map((ind, i) => (
            <ImageTextBlock key={i} {...ind} img={INDUSTRY_IMGS[i]} reverse={i % 2 === 1} />
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section style={{ background: '#fff', padding: '80px 70px' }} className="section-pad-h">
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <SectionHeader
            label={c.certsSection.label}
            title={c.certsSection.title}
            titleGold={c.certsSection.titleGold}
            subtitle={c.certsSection.subtitle}
          />
          <CertBadges items={CERT_BADGES} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, marginTop: 52 }} className="cert-grid">
            {c.certText.map((block, i) => {
              const paras = block.paragraphs || [block.p1, block.p2].filter(Boolean)
              return (
                <div key={i}>
                  <h3 style={{ fontSize: 18, fontWeight: 800, color: 'var(--navy)', marginBottom: 16 }}>{block.title}</h3>
                  {paras.map((p, j) => (
                    <p key={j} style={{ fontSize: 14, color: 'rgba(12,74,110,0.65)', lineHeight: 1.85, marginBottom: 12 }}>{p}</p>
                  ))}
                </div>
              )
            })}
          </div>
          <style>{`.cert-grid { grid-template-columns: 1fr 1fr; } @media (max-width: 768px) { .cert-grid { grid-template-columns: 1fr !important; } }`}</style>
        </div>
      </section>

      {/* Packaging tips */}
      <section style={{ background: 'var(--cream)', padding: '80px 70px' }} className="section-pad-h">
        <SectionHeader
          label={c.packagingSection.label}
          title={c.packagingSection.title}
          titleGold={c.packagingSection.titleGold}
          subtitle={c.packagingSection.subtitle}
        />
        <HighlightGrid items={c.packagingItems} />
      </section>

      <CloudDivider bgColor="var(--cream)" fill="#ffffff" />
      <Process />
      <FAQSection
        title={c.faqTitle}
        items={c.faqItems}
        bg="var(--cream)"
      />

      <CTABanner
        title={c.cta.title}
        subtitle={c.cta.subtitle}
        btnText={c.cta.btnText || c.cta.btn}
        onBtn={() => transitionTo('/contact')}
      />

      <CloudDivider bgColor="var(--navy)" fill="var(--navy)" fillTo="#0C4A6E" flip />
      <Footer />

      <style>{`
        .section-pad-h { padding-left: 70px; padding-right: 70px; }
        .services-detail-grid { grid-template-columns: repeat(3,1fr); }
        @media (max-width: 1100px) {
          .section-pad-h { padding-left: 28px !important; padding-right: 28px !important; }
          .services-detail-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 640px) {
          .services-detail-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  )
}
