export type ThemeKey = 'princess' | 'adventure' | 'pixar' | 'fantasy' | 'classic' | 'girlpower'

export type AppTheme = {
  key: ThemeKey
  name: string
  palette: { bg: string; fg: string; a: string; b: string; c: string }
  fonts: { heading: string; body: string }
  filterCss: string
  stickers: { label: string; emoji: string }[]
  frameDefaults: { borderColor: string }
}