import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import Footer from '../components/Footer'
import { useLang } from '../contexts/LangContext'
import { usePageTransition } from '../contexts/TransitionContext'
import { blogs } from '../data/blogs'

export default function BlogPostPage() {
  const { slug } = useParams()
  const { lang } = useLang()
  const { transitionTo } = usePageTransition()
  const blog = blogs.find((b) => b.slug === slug)
  const content = blog ? blog[lang] : null

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  useEffect(() => {
    if (content) document.title = `${content.title} | OKI WAY`
  }, [content])

  if (!blog) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--navy)' }}>
        <div style={{ textAlign: 'center', color: '#fff' }}>
          <div style={{ fontSize: 64, fontWeight: 900, color: 'var(--gold)', marginBottom: 16 }}>404</div>
          <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 32 }}>Article not found</p>
          <button onClick={() => transitionTo('/blog')} style={{
            background: 'var(--gold)', color: 'var(--navy)', border: 'none',
            padding: '12px 28px', borderRadius: 3, fontWeight: 800,
            fontSize: 10, letterSpacing: 2.5, textTransform: 'uppercase',
            cursor: 'pointer', fontFamily: 'inherit',
          }}>← Back to Blog</button>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Hero */}
      <div style={{
        background: 'var(--navy)', position: 'relative', overflow: 'hidden',
        padding: '140px 70px 0',
      }} className="post-hero-pad">
        {/* Dot grid */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle, rgba(196,154,42,0.07) 1px, transparent 1px)',
          backgroundSize: '32px 32px', pointerEvents: 'none',
        }} />
        {/* Gold glow */}
        <div style={{
          position: 'absolute', top: -100, right: -100,
          width: 500, height: 500, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(196,154,42,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: 860, margin: '0 auto' }}>
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}
          >
            <button
              onClick={() => transitionTo('/blog')}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                fontSize: 9, fontWeight: 700, letterSpacing: 3,
                textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)',
                fontFamily: 'inherit', padding: 0, transition: 'color 0.3s',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--gold)'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.35)'}
            >
              {lang === 'ro' ? 'Blog' : lang === 'ru' ? 'Блог' : 'Blog'}
            </button>
            <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: 10 }}>›</span>
            <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--gold)' }}>
              {blog.category[lang]}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontSize: 'clamp(30px, 4.5vw, 58px)',
              fontWeight: 900, lineHeight: 1.05,
              letterSpacing: '-2px', color: '#fff',
              marginBottom: 24,
            }}
          >
            {content.title}
          </motion.h1>

          {/* Meta */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap', marginBottom: 40 }}
          >
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', fontWeight: 600 }}>
              {new Date(blog.date).toLocaleDateString(
                lang === 'ro' ? 'ro-RO' : lang === 'ru' ? 'ru-RU' : 'en-GB',
                { day: 'numeric', month: 'long', year: 'numeric' }
              )}
            </span>
            <span style={{ width: 3, height: 3, borderRadius: '50%', background: 'rgba(196,154,42,0.5)' }} />
            <span style={{ fontSize: 12, color: 'var(--gold)', fontWeight: 700 }}>
              {blog.readTime[lang]} {lang === 'ro' ? 'citire' : lang === 'ru' ? 'чтения' : 'read'}
            </span>
            <span style={{ width: 3, height: 3, borderRadius: '50%', background: 'rgba(196,154,42,0.5)' }} />
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', fontWeight: 600 }}>OKI WAY</span>
          </motion.div>
        </div>

        {/* Cover image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            maxWidth: 960, margin: '0 auto',
            position: 'relative', zIndex: 1,
          }}
        >
          <img
            src={blog.image}
            alt={content.title}
            style={{
              width: '100%', borderRadius: '6px 6px 0 0',
              aspectRatio: '21/9', objectFit: 'cover', display: 'block',
            }}
          />
        </motion.div>

        {/* Bottom gold line */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 1,
          background: 'linear-gradient(to right, var(--gold), rgba(196,154,42,0.3), transparent)',
        }} />
      </div>

      {/* Article body */}
      <section style={{ background: '#fff', padding: '72px 70px 100px' }} className="post-body-pad">
        <div style={{ maxWidth: 860, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 280px', gap: 64, alignItems: 'start' }} className="post-body-grid">
          {/* Main content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Excerpt / intro */}
            <p style={{
              fontSize: 17, color: 'rgba(12,74,110,0.7)',
              lineHeight: 1.85, fontWeight: 400,
              borderLeft: '3px solid var(--gold)',
              paddingLeft: 20, marginBottom: 48,
            }}>
              {content.excerpt}
            </p>

            {/* Article body or coming soon */}
            {content.bodyHtml ? (
              <div
                className="article-body"
                dangerouslySetInnerHTML={{ __html: content.bodyHtml }}
              />
            ) : (
              <div style={{
                padding: '48px 40px', textAlign: 'center',
                background: 'rgba(196,154,42,0.04)',
                border: '1px dashed rgba(196,154,42,0.3)',
                borderRadius: 6,
              }}>
                <div style={{ fontSize: 36, marginBottom: 16 }}>✍️</div>
                <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--navy)', marginBottom: 8 }}>
                  {lang === 'ro' ? 'Articol în pregătire' : lang === 'ru' ? 'Статья готовится' : 'Article coming soon'}
                </div>
                <div style={{ fontSize: 13, color: 'rgba(12,74,110,0.5)', lineHeight: 1.7 }}>
                  {lang === 'ro'
                    ? 'Conținutul complet al acestui articol va fi disponibil în curând.'
                    : lang === 'ru'
                    ? 'Полный контент этой статьи скоро будет доступен.'
                    : 'The full content of this article will be available soon.'}
                </div>
              </div>
            )}
          </motion.div>

          {/* Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ position: 'sticky', top: 110 }}
          >
            {/* Keywords */}
            <div style={{
              padding: '24px 24px 28px',
              border: '1px solid rgba(12,74,110,0.09)',
              borderRadius: 6, marginBottom: 20,
            }}>
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 3.5, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 16 }}>
                {lang === 'ro' ? 'Cuvinte Cheie' : lang === 'ru' ? 'Ключевые слова' : 'Keywords'}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {content.keywords.map((kw) => (
                  <span key={kw} style={{
                    fontSize: 9, fontWeight: 700, letterSpacing: 1,
                    textTransform: 'uppercase', padding: '4px 10px',
                    background: 'rgba(196,154,42,0.07)',
                    border: '1px solid rgba(196,154,42,0.18)',
                    borderRadius: 2, color: 'var(--gold)',
                  }}>
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div style={{
              padding: '28px 24px',
              background: 'var(--navy)', borderRadius: 6,
            }}>
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 12 }}>
                OKI WAY
              </div>
              <div style={{ fontSize: 15, fontWeight: 900, color: '#fff', lineHeight: 1.3, marginBottom: 10 }}>
                {lang === 'ro' ? 'Ai nevoie de o ofertă?' : lang === 'ru' ? 'Нужно предложение?' : 'Need a quote?'}
              </div>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, marginBottom: 20 }}>
                {lang === 'ro'
                  ? 'Răspundem în mai puțin de 2 ore.'
                  : lang === 'ru'
                  ? 'Ответим менее чем за 2 часа.'
                  : 'We respond in less than 2 hours.'}
              </p>
              <button
                onClick={() => transitionTo('/contact')}
                style={{
                  width: '100%', background: 'var(--gold)', color: 'var(--navy)',
                  border: 'none', padding: '12px', borderRadius: 3,
                  fontSize: 9, fontWeight: 800, letterSpacing: 2.5,
                  textTransform: 'uppercase', cursor: 'pointer', fontFamily: 'inherit',
                }}
              >
                {lang === 'ro' ? 'Solicită Ofertă' : lang === 'ru' ? 'Запросить' : 'Get a Quote'}
              </button>
            </div>

            {/* Other articles */}
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 3.5, textTransform: 'uppercase', color: 'rgba(12,74,110,0.4)', marginBottom: 14 }}>
                {lang === 'ro' ? 'Alte Articole' : lang === 'ru' ? 'Другие Статьи' : 'More Articles'}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {blogs.filter((b) => b.slug !== slug).slice(0, 3).map((b) => (
                  <div
                    key={b.slug}
                    onClick={() => transitionTo(`/blog/${b.slug}`)}
                    style={{
                      padding: '12px 14px',
                      border: '1px solid rgba(12,74,110,0.08)',
                      borderRadius: 4, cursor: 'pointer',
                      transition: 'border-color 0.3s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(196,154,42,0.3)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(12,74,110,0.08)'}
                  >
                    <div style={{ fontSize: 9, color: 'var(--gold)', fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 5 }}>
                      {b.category[lang]}
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--navy)', lineHeight: 1.4 }}>
                      {b[lang].title}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>
      </section>

      <Footer />

      <style>{`
        .post-hero-pad { padding: 140px 70px 0; }
        .post-body-pad { padding: 72px 70px 100px; }
        .post-body-grid { grid-template-columns: 1fr 280px; }
        @media (max-width: 1100px) {
          .post-hero-pad { padding: 120px 28px 0 !important; }
          .post-body-pad { padding: 56px 28px 80px !important; }
          .post-body-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .post-hero-pad { padding: 110px 20px 0 !important; }
          .post-body-pad { padding: 40px 20px 64px !important; }
        }
        .article-body { color: rgba(12,74,110,0.85); font-size: 16px; line-height: 1.85; }
        .article-body h2 {
          font-size: clamp(20px, 2.5vw, 28px); font-weight: 900;
          color: var(--navy); margin: 52px 0 18px; letter-spacing: -0.5px; line-height: 1.2;
          padding-top: 12px; border-top: 2px solid rgba(196,154,42,0.15);
        }
        .article-body h2:first-child { margin-top: 0; border-top: none; padding-top: 0; }
        .article-body h3 {
          font-size: clamp(16px, 2vw, 20px); font-weight: 800;
          color: var(--navy); margin: 36px 0 12px; letter-spacing: -0.3px;
        }
        .article-body h4 {
          font-size: 15px; font-weight: 700; color: var(--navy);
          margin: 24px 0 8px; text-transform: uppercase; letter-spacing: 1px;
        }
        .article-body p { margin-bottom: 20px; }
        .article-body ul, .article-body ol { margin: 16px 0 24px 24px; }
        .article-body li { margin-bottom: 8px; line-height: 1.75; }
        .article-body strong { color: var(--navy); font-weight: 700; }
        .article-body em { color: rgba(12,74,110,0.65); font-style: italic; }
        .article-body table {
          width: 100%; border-collapse: collapse; margin: 28px 0;
          font-size: 14px; border-radius: 6px; overflow: hidden;
          box-shadow: 0 1px 6px rgba(12,74,110,0.08);
        }
        .article-body th {
          background: var(--navy); color: #fff; padding: 12px 16px;
          text-align: left; font-size: 11px; font-weight: 700;
          letter-spacing: 1.5px; text-transform: uppercase;
        }
        .article-body td {
          padding: 11px 16px; border-bottom: 1px solid rgba(12,74,110,0.07);
          color: rgba(12,74,110,0.8);
        }
        .article-body tr:nth-child(even) td { background: rgba(196,154,42,0.03); }
        .article-body tr:last-child td { border-bottom: none; }
        .article-body .info-box {
          background: rgba(196,154,42,0.05); border-left: 4px solid var(--gold);
          padding: 20px 24px; margin: 28px 0; border-radius: 0 6px 6px 0;
        }
        .article-body .info-box p { margin-bottom: 0; }
        .article-body .warning-box {
          background: rgba(220,38,38,0.04); border-left: 4px solid #dc2626;
          padding: 20px 24px; margin: 28px 0; border-radius: 0 6px 6px 0;
        }
        .article-body .faq-item { margin-bottom: 32px; }
        .article-body .faq-item h3 { margin-top: 0; color: var(--gold); font-size: 15px; }
        .article-body blockquote {
          margin: 28px 0; padding: 20px 28px;
          background: rgba(12,74,110,0.03); border-left: 3px solid var(--gold);
          font-size: 17px; font-style: italic; color: rgba(12,74,110,0.7);
        }
      `}</style>
    </>
  )
}
