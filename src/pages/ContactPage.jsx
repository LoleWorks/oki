import Footer from '../components/Footer'
import PageHero from '../components/PageHero'
import Contact from '../components/Contact'
import CloudDivider from '../components/CloudDivider'
import { useLang } from '../contexts/LangContext'
import { SITE_VARIANT } from '../config/siteConfig'
import { getContactContent } from '../data/pageContent/contact'
import { TrustBar, SectionHeader, HighlightGrid, FAQSection, CompareTable } from '../components/PageSections'

export default function ContactPage() {
  const { lang } = useLang()
  const c = getContactContent(lang, SITE_VARIANT)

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

      {/* Why contact us */}
      <section style={{ background: 'var(--cream)', padding: '72px 70px 0' }} className="section-pad-h">
        <SectionHeader
          label={c.whySection.label}
          title={c.whySection.title}
          titleGold={c.whySection.titleGold}
          subtitle={c.whySection.subtitle}
        />
        <HighlightGrid items={c.whySection.items} />
      </section>

      {/* The form */}
      <Contact />

      {/* What happens next */}
      <section style={{ background: '#fff', padding: '80px 70px' }} className="section-pad-h">
        <SectionHeader
          label={c.processSection.label}
          title={c.processSection.title}
          titleGold={c.processSection.titleGold}
          subtitle={c.processSection.subtitle}
        />
        <HighlightGrid items={c.processSection.items} />
      </section>

      {/* Price factors */}
      <section style={{ background: 'var(--cream)', padding: '80px 70px' }} className="section-pad-h">
        <SectionHeader
          label={c.priceSection.label}
          title={c.priceSection.title}
          titleGold={c.priceSection.titleGold}
          subtitle={c.priceSection.subtitle}
        />
        <CompareTable
          headers={c.priceSection.headers}
          rows={c.priceSection.rows}
        />
      </section>

      <FAQSection
        title={c.faqTitle}
        items={c.faqItems}
        bg="#fff"
      />

      <CloudDivider bgColor="#fff" fill="var(--cream)" fillTo="#0C4A6E" />
      <Footer />

      <style>{`
        .section-pad-h { padding-left: 70px; padding-right: 70px; }
        @media (max-width: 1100px) { .section-pad-h { padding-left: 28px !important; padding-right: 28px !important; } }
      `}</style>
    </>
  )
}
