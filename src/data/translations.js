import { SITE_VARIANT } from '../config/siteConfig'
import { T as T_MD } from './translations.md'
import { T as T_RO } from './translations.ro'

export const T = SITE_VARIANT === 'ro' ? T_RO : T_MD
