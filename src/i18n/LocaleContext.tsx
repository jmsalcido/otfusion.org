/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from 'react'
import { translations, type Locale, type Translation } from './translations'

interface LocaleContextValue {
  locale: Locale
  setLocale: (value: Locale) => void
  t: Translation
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined)

function initialLocale(): Locale {
  if (window.location.pathname.replace(/\/$/, '') === '/pensar-claro') return 'es'
  try {
    return window.localStorage.getItem('otfusion_locale') === 'es' ? 'es' : 'en'
  } catch {
    return 'en'
  }
}

export const LocaleProvider = ({ children }: { children: ReactNode }) => {
  const [locale, select] = useState(initialLocale)
  const setLocale = (value: Locale) => {
    select(value)
    try {
      window.localStorage.setItem('otfusion_locale', value)
    } catch {
      // In restricted browsers the choice still lasts for this visit.
    }
  }
  return (
    <LocaleContext.Provider value={{ locale, setLocale, t: translations[locale] }}>
      {children}
    </LocaleContext.Provider>
  )
}

export const useLocale = () => {
  const context = useContext(LocaleContext)
  if (!context) throw new Error('useLocale must be used within LocaleProvider')
  return context
}
