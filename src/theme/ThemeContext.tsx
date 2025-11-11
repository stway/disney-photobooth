import { createContext, useContext, useMemo, useState, ReactNode, useEffect } from 'react'
import { THEMES, DEFAULT_THEME_KEY } from './themes'
import type { AppTheme, ThemeKey } from '@/types'

const ThemeCtx = createContext<{ theme: AppTheme; setThemeByKey: (k: ThemeKey)=>void }>({
  theme: THEMES[0], setThemeByKey: ()=>{}
})

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [key, setKey] = useState<ThemeKey>(()=> (localStorage.getItem('themeKey') as any) || DEFAULT_THEME_KEY)
  const theme = useMemo(()=> THEMES.find(t=>t.key===key) || THEMES[0], [key])
  useEffect(()=>{ localStorage.setItem('themeKey', key) }, [key])
  return <ThemeCtx.Provider value={{ theme, setThemeByKey: setKey }}>{children}</ThemeCtx.Provider>
}
export function useAppTheme(){ return useContext(ThemeCtx) }