import { createContext, useContext, useState } from 'react'
import { T } from '../data/translations'
import { AVAILABLE_LANGS } from '../config/siteConfig'

const LangContext = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLangRaw] = useState(() => {
    const saved = localStorage.getItem('oki_lang')
    if (saved && AVAILABLE_LANGS.includes(saved)) return saved
    return AVAILABLE_LANGS[0]
  })

  const setLang = (l) => {
    if (AVAILABLE_LANGS.includes(l)) {
      setLangRaw(l)
      localStorage.setItem('oki_lang', l)
    }
  }

  const t = T[lang]
  return (
    <LangContext.Provider value={{ lang, setLang, t, availableLangs: AVAILABLE_LANGS }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}
