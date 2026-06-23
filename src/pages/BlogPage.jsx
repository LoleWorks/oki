import { useState } from 'react'
import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'
import Footer from '../components/Footer'
import { useReveal } from '../components/useReveal'
import { useLang } from '../contexts/LangContext'
import { usePageTransition } from '../contexts/TransitionContext'
import { blogs } from '../data/blogs'

function BlogCard({ blog, index }) {
  const { lang } = useLang()
  const { transitionTo } = usePageTransition()
  const { ref, isInView } = useReveal()
  const [hov, setHov] = useState(false)
  const content = blog[lang]

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.08 }}
      onHoverStart={() => setHov(true)}
      onHoverEnd={() => setHov(false)}
      onClick={() => transitionTo(`/blog/${blog.slug}`)}
      style={{
        background: '#fff',
        border: hov ? '1px solid rgba(196,154,42,0.35)' : '1px solid rgba(12,74,110,0.09)',
        borderRadius: 6,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.35s',
        boxShadow: hov ? '0 12px 40px rgba(12,74,110,0.10)' : '0 2px 12px rgba(12,74,110,0.04)',
        transform: hov ? 'translateY(-4px)' : 'none',
      }}
    >
      {/* Image */}
      <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '16/9' }}>
        <img
          src={blog.image}
          alt={content.title}
          loading="lazy"
          style={{
            width: '100%', height: '100%', objectFit: 'cover', display: 'block',
            transform: hov ? 'scale(1.04)' : 'scale(1)',
            transition: 'transform 0.55s ease',
          }}
        />
        {/* Category badge */}
        <div style={{
          position: 'absolute', top: 16, left: 16,
          background: 'var(--gold)', color: 'var(--navy)',
          fontSize: 9, fontWeight: 800, letterSpacing: 2,
          textTransform: 'uppercase', padding: '5px 12px', borderRadius: 2,
        }}>
          {blog.category[lang]}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '28px 28px 32px' }}>
        {/* Meta row */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 16,
          marginBottom: 14,
        }}>
          <span style={{ fontSize: 11, color: 'rgba(12,74,110,0.4)', fontWeight: 600 }}>
            {new Date(blog.date).toLocaleDateString(
              lang === 'ro' ? 'ro-RO' : lang === 'ru' ? 'ru-RU' : 'en-GB',
              { day: 'numeric', month: 'long', year: 'numeric' }
            )}
          </span>
          <span style={{ width: 3, height: 3, borderRadius: '50%', background: 'rgba(196,154,42,0.4)' }} />
          <span style={{ fontSize: 11, color: 'var(--gold)', fontWeight: 700 }}>
            {blog.readTime[lang]}
          </span>
        </div>

        {/* Title */}
        <h2 style={{
          fontSize: 18, fontWeight: 900,
          letterSpacing: -0.5, lineHeight: 1.3, marginBottom: 12,
          transition: 'color 0.3s',
          color: hov ? '#0C4A6E' : 'var(--navy)',
        }}>
          {content.title}
        </h2>

        {/* Excerpt */}
        <p style={{
          fontSize: 13, color: 'rgba(12,74,110,0.55)',
          lineHeight: 1.8, marginBottom: 20,
        }}>
          {content.excerpt}
        </p>

        {/* Keywords */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 22 }}>
          {content.keywords.slice(0, 3).map((kw) => (
            <span key={kw} style={{
              fontSize: 9, fontWeight: 700, letterSpacing: 1.2,
              textTransform: 'uppercase', padding: '3px 9px',
              background: 'rgba(196,154,42,0.07)',
              border: '1px solid rgba(196,154,42,0.18)',
              borderRadius: 2, color: 'var(--gold)',
            }}>
              {kw}
            </span>
          ))}
        </div>

        {/* Read more link */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          fontSize: 11, fontWeight: 800, letterSpacing: 2,
          textTransform: 'uppercase',
          color: hov ? 'var(--gold)' : 'var(--navy)',
          transition: 'color 0.3s',
        }}>
          {lang === 'ro' ? 'Citește articolul' : lang === 'ru' ? 'Читать статью' : 'Read article'}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
            style={{ transform: hov ? 'translateX(4px)' : 'none', transition: 'transform 0.3s' }}>
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </div>
      </div>

      {/* Gold top line on hover */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 2,
        background: 'linear-gradient(90deg, var(--gold), transparent)',
        transform: hov ? 'scaleX(1)' : 'scaleX(0)',
        transformOrigin: 'left', transition: 'transform 0.4s',
      }} />
    </motion.article>
  )
}

export default function BlogPage() {
  const { lang } = useLang()

  const heroContent = {
    ro: {
      label: 'Blog',
      title: 'RESURSE &',
      titleGold: 'GHIDURI PRACTICE',
      subtitle: 'Articole detaliate despre transport aerian, vamuire și logistică internațională  -  scrise de experți pentru importatorii din Moldova și România.',
      seoTitle: 'Blog Transport Aerian Moldova | Ghiduri Logistică | OKI WAY',
    },
    ru: {
      label: 'Блог',
      title: 'РЕСУРСЫ &',
      titleGold: 'ПРАКТИЧЕСКИЕ ГИДЫ',
      subtitle: 'Подробные статьи об авиаперевозках, таможне и международной логистике  -  написанные экспертами для импортёров Молдовы и Румынии.',
      seoTitle: 'Блог Авиаперевозки Молдова | Гиды по Логистике | OKI WAY',
    },
    en: {
      label: 'Blog',
      title: 'RESOURCES &',
      titleGold: 'PRACTICAL GUIDES',
      subtitle: 'Detailed articles about air freight, customs clearance and international logistics  -  written by experts for importers in Moldova and Romania.',
      seoTitle: 'Air Freight Blog Moldova | Logistics Guides | OKI WAY',
    },
  }

  const h = heroContent[lang]

  return (
    <>
      <PageHero
        label={h.label}
        title={h.title}
        titleGold={h.titleGold}
        subtitle={h.subtitle}
        seoTitle={h.seoTitle}
      />

      {/* Blog grid */}
      <section style={{ background: 'var(--cream)', padding: '80px 70px' }} className="blog-section-pad">
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              display: 'flex', alignItems: 'center', gap: 24,
              marginBottom: 52,
            }}
          >
            <div style={{
              fontSize: 9, fontWeight: 700, letterSpacing: 4,
              textTransform: 'uppercase', color: 'var(--gold)',
            }}>
              {lang === 'ro' ? `${blogs.length} articole` : lang === 'ru' ? `${blogs.length} статей` : `${blogs.length} articles`}
            </div>
            <div style={{ flex: 1, height: 1, background: 'rgba(196,154,42,0.2)' }} />
          </motion.div>

          {/* Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 28,
          }} className="blog-grid">
            {blogs.map((blog, i) => (
              <div key={blog.slug} style={{ position: 'relative' }}>
                <BlogCard blog={blog} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        .blog-section-pad { padding: 80px 70px; }
        .blog-grid { grid-template-columns: repeat(3, 1fr); }
        @media (max-width: 1100px) {
          .blog-section-pad { padding: 60px 28px !important; }
          .blog-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .blog-section-pad { padding: 48px 20px !important; }
          .blog-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  )
}
