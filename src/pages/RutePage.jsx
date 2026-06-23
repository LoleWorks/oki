import Footer from '../components/Footer'
import PageHero from '../components/PageHero'
import Routes from '../components/Routes'
import CloudDivider from '../components/CloudDivider'
import { motion } from 'framer-motion'
import { useReveal } from '../components/useReveal'
import { usePageTransition } from '../contexts/TransitionContext'
import { useLang } from '../contexts/LangContext'
import { SITE_VARIANT } from '../config/siteConfig'
import { getRuteContent } from '../data/pageContent/rute'
import {
  TrustBar, SectionHeader, ImageTextBlock,
  FAQSection, HighlightGrid, CTABanner, CompareTable,
} from '../components/PageSections'

const REGION_IMGS = [
  'https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&auto=format&fit=crop&q=80',
]

function RouteRow({ route, index }) {
  const { ref, isInView } = useReveal()
  return (
    <motion.tr ref={ref} initial={{ opacity: 0, x: -20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: index * 0.07 }}
      style={{ borderBottom: '1px solid rgba(12,74,110,0.08)' }}
    >
      <td style={{ padding: '16px 20px', fontWeight: 700, fontSize: 13, color: 'var(--navy)' }}>{route.region}</td>
      <td style={{ padding: '16px 20px', fontSize: 12, color: 'rgba(12,74,110,0.6)' }}>{route.hubs}</td>
      <td style={{ padding: '16px 20px', textAlign: 'center' }}>
        <span style={{ fontSize: 9, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', padding: '4px 10px', borderRadius: 2, background: 'rgba(196,154,42,0.1)', border: '1px solid rgba(196,154,42,0.3)', color: 'var(--gold)' }}>{route.freq}</span>
      </td>
      <td style={{ padding: '16px 20px', textAlign: 'center', fontSize: 12, fontWeight: 700, color: 'var(--navy)' }}>{route.transit}</td>
    </motion.tr>
  )
}

export default function RutePage() {
  const { transitionTo } = usePageTransition()
  const { lang } = useLang()
  const c = getRuteContent(lang, SITE_VARIANT)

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

      <Routes />

      {/* Route frequency table */}
      <section style={{ background: '#fff', padding: '80px 70px' }} className="section-pad-h">
        <SectionHeader
          label={c.tableSection.label}
          title={c.tableSection.title}
          titleGold={c.tableSection.titleGold}
          subtitle={c.tableSection.subtitle}
        />
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', border: '1px solid rgba(12,74,110,0.09)', borderRadius: 6, overflow: 'hidden' }}>
            <thead>
              <tr style={{ background: 'var(--navy)' }}>
                {c.tableSection.headers.map((h, i) => (
                  <th key={h} style={{ padding: '14px 20px', textAlign: i === 0 || i === 1 ? 'left' : 'center', fontSize: 9, fontWeight: 700, letterSpacing: 2.5, textTransform: 'uppercase', color: 'var(--gold)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.routeTable.map((r, i) => <RouteRow key={i} route={r} index={i} />)}
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: 12, color: 'rgba(12,74,110,0.4)', marginTop: 12, fontStyle: 'italic' }}>
          {c.tableSection.note}
        </p>
      </section>

      {/* Region deep dives */}
      <section style={{ background: 'var(--cream)', padding: '80px 70px' }} className="section-pad-h">
        <SectionHeader
          label={c.regionsSection.label}
          title={c.regionsSection.title}
          titleGold={c.regionsSection.titleGold}
          subtitle={c.regionsSection.subtitle}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 72 }}>
          {c.regions.map((region, i) => (
            <ImageTextBlock
              key={i}
              img={REGION_IMGS[i]}
              imgAlt={region.imgAlt}
              label={region.label}
              title={region.title}
              reverse={region.reverse || false}
              paragraphs={region.paragraphs}
            />
          ))}
        </div>
      </section>

      {/* Incoterms guide */}
      <section style={{ background: '#fff', padding: '80px 70px' }} className="section-pad-h">
        <SectionHeader
          label={c.incotermsSection.label}
          title={c.incotermsSection.title}
          titleGold={c.incotermsSection.titleGold}
          subtitle={c.incotermsSection.subtitle}
        />
        <CompareTable
          headers={c.incotermsSection.headers}
          rows={c.incotermsSection.rows}
        />
        <div style={{ marginTop: 40, padding: '24px 28px', background: 'rgba(196,154,42,0.06)', border: '1px solid rgba(196,154,42,0.2)', borderRadius: 6 }}>
          <p style={{ fontSize: 14, color: 'rgba(12,74,110,0.7)', lineHeight: 1.9 }}>
            <strong style={{ color: 'var(--navy)' }}>OKI WAY:</strong> {c.incotermsSection.tip}
          </p>
        </div>
      </section>

      {/* Customs guide */}
      <section style={{ background: 'var(--cream)', padding: '80px 70px' }} className="section-pad-h">
        <SectionHeader
          label={c.customsSection.label}
          title={c.customsSection.title}
          titleGold={c.customsSection.titleGold}
          subtitle={c.customsSection.subtitle}
        />
        <HighlightGrid items={c.customsSection.steps} />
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
