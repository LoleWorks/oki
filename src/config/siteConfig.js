// Set at build time via VITE_SITE_VARIANT=md|ro
// Build commands:  npm run build:md  /  npm run build:ro
// Dev default: md (see .env)
export const SITE_VARIANT = import.meta.env.VITE_SITE_VARIANT === 'ro' ? 'ro' : 'md'

// .ro site shows only Romanian + English; .md site shows all three
export const AVAILABLE_LANGS = SITE_VARIANT === 'ro' ? ['ro', 'en'] : ['ro', 'ru', 'en']

export const CONTACT_INFO = SITE_VARIANT === 'ro'
  ? {
      director: 'Eugeniu Lefter',
      phone: { value: '+40727666660', href: 'tel:+40727666660' },
      email: { value: 'eugeniu.lef@okilogistics.com', href: 'mailto:eugeniu.lef@okilogistics.com' },
      phoneLabel: 'cl2',
    }
  : {
      director: 'Vitalie Turcan',
      phone: { value: '+373 (78) 111 887', href: 'tel:+37378111887' },
      email: { value: 'v.turcan@okilogistics.com', href: 'mailto:v.turcan@okilogistics.com' },
      phoneLabel: 'cl1',
    }

export const SITE_URLS = {
  md: 'https://okiway.md',
  ro: 'https://okiway.ro',
}

export const FORM_ENDPOINT = SITE_VARIANT === 'md' ? 'https://formspree.io/f/mqeglgln' : null
