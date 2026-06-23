import { chinaMoldovaContent } from './blog-content/china-moldova'
import { europaMoldovaContent } from './blog-content/europa-moldova'
import { vamuireMariuriMoldovaContent } from './blog-content/vamuire-marfuri-moldova'
import { cargoSupradimensionatContent } from './blog-content/cargo-supradimensionat'
import { romaniaMoldovaContent } from './blog-content/romania-moldova'
import { chinaRomaniaContent } from './blog-content/china-romania'
import { silkWayRomaniaContent } from './blog-content/silk-way-romania'
import { importUeRomaniaContent } from './blog-content/import-ue-romania'
import { SITE_VARIANT } from '../config/siteConfig'

const allBlogs = [
  // ── Moldova-only posts ──────────────────────────────────────────────
  {
    slug: 'transport-aerian-china-moldova',
    variants: ['md'],
    date: '2026-03-24',
    readTime: { ro: '22 min', ru: '22 мин', en: '22 min' },
    category: { ro: 'Import & Export', ru: 'Импорт & Экспорт', en: 'Import & Export' },
    image: 'https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=800&auto=format&fit=crop&q=80',
    ro: {
      title: 'Transport Aerian din China în Moldova: Ghid Complet 2026',
      excerpt: 'Tot ce trebuie să știi despre importul de mărfuri din China direct în Moldova prin transport aerian  -  rute, tarife, vamuire și timp de livrare.',
      keywords: chinaMoldovaContent.ro.keywords,
      bodyHtml: chinaMoldovaContent.ro.bodyHtml,
    },
    ru: {
      title: 'Авиаперевозки из Китая в Молдову: Полное Руководство 2026',
      excerpt: 'Всё, что нужно знать об импорте грузов из Китая в Молдову авиатранспортом  -  маршруты, тарифы, таможня и сроки доставки.',
      keywords: chinaMoldovaContent.ru.keywords,
      bodyHtml: chinaMoldovaContent.ru.bodyHtml,
    },
    en: {
      title: 'Air Freight from China to Moldova: Complete Guide 2026',
      excerpt: 'Everything you need to know about importing goods from China to Moldova by air  -  routes, rates, customs clearance and delivery times.',
      keywords: chinaMoldovaContent.en.keywords,
      bodyHtml: chinaMoldovaContent.en.bodyHtml,
    },
  },
  {
    slug: 'vamuire-marfuri-moldova-ghid',
    variants: ['md'],
    date: '2025-02-18',
    readTime: { ro: '20 min', ru: '20 мин', en: '20 min' },
    category: { ro: 'Vamuire & Legislație', ru: 'Таможня & Законодательство', en: 'Customs & Legislation' },
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&auto=format&fit=crop&q=80',
    ro: {
      title: 'Vamuire Mărfuri Moldova 2025: Ghid Complet pentru Importatori',
      excerpt: 'Procedura vamală de import în Moldova explicată pas cu pas  -  documente necesare, taxe vamale, clasificare HS și cum să eviți întârzierile la frontieră.',
      keywords: vamuireMariuriMoldovaContent.ro.keywords,
      bodyHtml: vamuireMariuriMoldovaContent.ro.bodyHtml,
    },
    ru: {
      title: 'Таможенное Оформление в Молдове 2025: Полное Руководство',
      excerpt: 'Процедура таможенного оформления импорта в Молдове по шагам  -  необходимые документы, таможенные пошлины и как избежать задержек на границе.',
      keywords: vamuireMariuriMoldovaContent.ru.keywords,
      bodyHtml: vamuireMariuriMoldovaContent.ru.bodyHtml,
    },
    en: {
      title: 'Customs Clearance Moldova 2025: Complete Guide for Importers',
      excerpt: 'Moldova import customs procedures explained step by step  -  required documents, customs duties, HS classification and how to avoid border delays.',
      keywords: vamuireMariuriMoldovaContent.en.keywords,
      bodyHtml: vamuireMariuriMoldovaContent.en.bodyHtml,
    },
  },
  {
    slug: 'transport-aerian-europa-moldova',
    variants: ['md'],
    date: '2025-01-25',
    readTime: { ro: '18 min', ru: '18 мин', en: '18 min' },
    category: { ro: 'Rute & Destinații', ru: 'Маршруты & Направления', en: 'Routes & Destinations' },
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&auto=format&fit=crop&q=80',
    ro: {
      title: 'Transport Aerian din Europa în Moldova: Frankfurt, Amsterdam, Paris',
      excerpt: 'Rute, frecvențe și tarife pentru transportul aerian de marfă din principalele hub-uri europene direct în Moldova. Ghid complet pentru importatori.',
      keywords: europaMoldovaContent.ro.keywords,
      bodyHtml: europaMoldovaContent.ro.bodyHtml,
    },
    ru: {
      title: 'Авиаперевозки из Европы в Молдову: Франкфурт, Амстердам, Париж',
      excerpt: 'Маршруты, частота рейсов и тарифы на авиаперевозку грузов из основных европейских хабов прямо в Молдову.',
      keywords: europaMoldovaContent.ru.keywords,
      bodyHtml: europaMoldovaContent.ru.bodyHtml,
    },
    en: {
      title: 'Air Freight from Europe to Moldova: Frankfurt, Amsterdam, Paris',
      excerpt: 'Routes, frequencies and rates for air cargo from the main European hubs directly to Moldova. Complete guide for importers.',
      keywords: europaMoldovaContent.en.keywords,
      bodyHtml: europaMoldovaContent.en.bodyHtml,
    },
  },
  {
    slug: 'cargo-supradimensionat-transport-utilaje',
    variants: ['md'],
    date: '2025-01-08',
    readTime: { ro: '16 min', ru: '16 мин', en: '16 min' },
    category: { ro: 'Cargo Special', ru: 'Спецкарго', en: 'Special Cargo' },
    image: 'https://images.unsplash.com/photo-1774698055539-252baebadf8f?w=800&auto=format&fit=crop&q=80',
    ro: {
      title: 'Cargo Supradimensionat prin Avion: Ghid Transport Utilaje 2025',
      excerpt: 'Cum se transportă utilaje industriale, turbine și echipamente grele prin transport aerian. Boeing 747-8F nose-loader, proceduri și costuri reale.',
      keywords: cargoSupradimensionatContent.ro.keywords,
      bodyHtml: cargoSupradimensionatContent.ro.bodyHtml,
    },
    ru: {
      title: 'Негабаритный Груз Авиацией: Руководство 2025',
      excerpt: 'Как перевозить промышленное оборудование, турбины и тяжёлые грузы авиатранспортом. Boeing 747-8F nose-loader, процедуры и реальные затраты.',
      keywords: cargoSupradimensionatContent.ru.keywords,
      bodyHtml: cargoSupradimensionatContent.ru.bodyHtml,
    },
    en: {
      title: 'Oversized Cargo by Air: Industrial Equipment Transport Guide 2025',
      excerpt: 'How to transport industrial machinery, turbines and heavy equipment by air freight. Boeing 747-8F nose-loader, procedures and real costs.',
      keywords: cargoSupradimensionatContent.en.keywords,
      bodyHtml: cargoSupradimensionatContent.en.bodyHtml,
    },
  },
  {
    slug: 'transport-aerian-romania-moldova',
    variants: ['md'],
    date: '2024-12-15',
    readTime: { ro: '19 min', ru: '19 мин', en: '19 min' },
    category: { ro: 'România & Moldova', ru: 'Румыния & Молдова', en: 'Romania & Moldova' },
    image: 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?w=800&auto=format&fit=crop&q=80',
    ro: {
      title: 'Transport Aerian România–Moldova: Ghid Complet Import-Export 2025',
      excerpt: 'Tot ce trebuie să știi dacă importezi sau exporți mărfuri între România și Moldova  -  rute aeriene, proceduri vamale, TVA și cum funcționează logistica bilaterală.',
      keywords: romaniaMoldovaContent.ro.keywords,
      bodyHtml: romaniaMoldovaContent.ro.bodyHtml,
    },
    ru: {
      title: 'Авиаперевозки Румыния–Молдова: Полное Руководство 2025',
      excerpt: 'Всё, что нужно знать об импорте и экспорте товаров между Румынией и Молдовой  -  авиамаршруты, таможня, НДС и двусторонняя логистика.',
      keywords: romaniaMoldovaContent.ru.keywords,
      bodyHtml: romaniaMoldovaContent.ru.bodyHtml,
    },
    en: {
      title: 'Air Freight Romania–Moldova: Complete Import-Export Guide 2025',
      excerpt: 'Everything you need to know if you import or export goods between Romania and Moldova  -  air routes, customs procedures, VAT and bilateral logistics.',
      keywords: romaniaMoldovaContent.en.keywords,
      bodyHtml: romaniaMoldovaContent.en.bodyHtml,
    },
  },

  // ── Romania-only posts ──────────────────────────────────────────────
  {
    slug: 'transport-aerian-china-romania',
    variants: ['ro'],
    date: '2026-03-20',
    readTime: { ro: '20 min', en: '20 min' },
    category: { ro: 'Import & Export', en: 'Import & Export' },
    image: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=800&auto=format&fit=crop&q=80',
    ro: {
      title: 'Transport Aerian din China în România: Ghid Complet Import 2026',
      excerpt: 'Tot ce trebuie să știi despre importul de mărfuri din China în România prin cargo aerian  -  rute, tarife, taxe vamale UE și timp de livrare. Ghid pentru importatorii români.',
      keywords: chinaRomaniaContent.ro.keywords,
      bodyHtml: chinaRomaniaContent.ro.bodyHtml,
    },
    en: {
      title: 'Air Freight from China to Romania: Complete Import Guide 2026',
      excerpt: 'Everything Romanian importers need to know about air cargo from China  -  routes, rates, EU customs duties and delivery times.',
      keywords: chinaRomaniaContent.en.keywords,
      bodyHtml: chinaRomaniaContent.en.bodyHtml,
    },
  },
  {
    slug: 'silk-way-airlines-romania',
    variants: ['ro'],
    date: '2026-02-10',
    readTime: { ro: '17 min', en: '17 min' },
    category: { ro: 'Rute & Destinații', en: 'Routes & Destinations' },
    image: 'https://images.unsplash.com/photo-1606768666853-403c90a981ad?w=800&auto=format&fit=crop&q=80',
    ro: {
      title: 'Silk Way Airlines în România: Rute Cargo din Asia prin Baku',
      excerpt: 'OKI WAY este reprezentanța oficială Silk Way Airlines în România. Acces direct la rute cargo din China, Asia Centrală, India și Orientul Mijlociu spre București.',
      keywords: silkWayRomaniaContent.ro.keywords,
      bodyHtml: silkWayRomaniaContent.ro.bodyHtml,
    },
    en: {
      title: 'Silk Way Airlines in Romania: Asia Cargo Routes via Baku',
      excerpt: 'OKI WAY is the official Silk Way Airlines representative in Romania. Direct access to cargo routes from China, Central Asia, India and the Middle East to Bucharest.',
      keywords: silkWayRomaniaContent.en.keywords,
      bodyHtml: silkWayRomaniaContent.en.bodyHtml,
    },
  },
  {
    slug: 'import-marfuri-romania-ghid-vamal',
    variants: ['ro'],
    date: '2026-01-15',
    readTime: { ro: '21 min', en: '21 min' },
    category: { ro: 'Vamuire & Legislație', en: 'Customs & Legislation' },
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format&fit=crop&q=80',
    ro: {
      title: 'Import Mărfuri în România 2026: Ghid Complet Procedură Vamală',
      excerpt: 'Procedura vamală de import în România (UE) explicată complet  -  EORI, coduri NC, taxe vamale, TVA deductibil, ICS2 și cele mai frecvente greșeli ale importatorilor.',
      keywords: importUeRomaniaContent.ro.keywords,
      bodyHtml: importUeRomaniaContent.ro.bodyHtml,
    },
    en: {
      title: 'Importing Goods into Romania 2026: Complete Customs Guide',
      excerpt: 'Romania EU import customs procedures explained in full  -  EORI, NC codes, customs duties, deductible VAT, ICS2 and the most common importer mistakes.',
      keywords: importUeRomaniaContent.en.keywords,
      bodyHtml: importUeRomaniaContent.en.bodyHtml,
    },
  },
]

export const blogs = allBlogs.filter(b => b.variants.includes(SITE_VARIANT))
