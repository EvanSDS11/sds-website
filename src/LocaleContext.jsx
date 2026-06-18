import { createContext, useContext, useState } from 'react'
import { LOCALES, t as translateFn, getLocale } from './i18n'

const LocaleCtx = createContext(null)

export function LocaleProvider({ children }) {
  const [code, setCodeState] = useState(() => {
    try { return localStorage.getItem('sds_locale') || 'us' } catch { return 'us' }
  })

  const setCode = (newCode) => {
    setCodeState(newCode)
    try { localStorage.setItem('sds_locale', newCode) } catch {}
  }

  const locale = getLocale(code)
  const t = (key) => translateFn(key, code)

  return (
    <LocaleCtx.Provider value={{ code, locale, t, setCode, LOCALES }}>
      {children}
    </LocaleCtx.Provider>
  )
}

export function useLocale() {
  const ctx = useContext(LocaleCtx)
  if (!ctx) {
    // Fallback if used outside provider
    return { code:'us', locale:LOCALES[0], t: k => translateFn(k,'us'), setCode:()=>{}, LOCALES }
  }
  return ctx
}

export default LocaleCtx
