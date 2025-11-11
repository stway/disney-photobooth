import type { AppTheme } from '@/types'

export const THEMES: AppTheme[] = [
  {
    key: 'princess',
    name: 'Princess 👑',
    palette: { bg: '#FADADD', fg: '#6b233b', a: '#F6E2B3', b: '#F2C1D1', c: '#E8B5CE' },
    fonts: { heading: '"Great Vibes", cursive', body: '"Parisienne", cursive' },
    filterCss: 'sepia(6%) saturate(110%) brightness(105%) contrast(95%) drop-shadow(0 0 0.25rem rgba(255,215,0,.35))',
    stickers: [
      { label: 'Tiara', emoji: '👑' },
      { label: 'Castle', emoji: '🏰' },
      { label: 'Rose', emoji: '🌹' },
      { label: 'Sparkles', emoji: '✨' }
    ],
    frameDefaults: { borderColor: '#E8B5CE' }
  },
  {
    key: 'adventure',
    name: 'Adventure 🦁',
    palette: { bg: '#F4A261', fg: '#1b2b2a', a: '#2A9D8F', b: '#E9C46A', c: '#264653' },
    fonts: { heading: '"Luckiest Guy", cursive', body: '"Comic Neue", cursive' },
    filterCss: 'saturate(115%) hue-rotate(-10deg) brightness(102%)',
    stickers: [
      { label: 'Paw', emoji: '🐾' },
      { label: 'Lion', emoji: '🦁' },
      { label: 'Tree', emoji: '🌳' },
      { label: 'Sun', emoji: '☀️' }
    ],
    frameDefaults: { borderColor: '#2A9D8F' }
  },
  {
    key: 'pixar',
    name: 'Pixar 🚀',
    palette: { bg: '#F9C80E', fg: '#1f1f1f', a: '#F86624', b: '#EA3546', c: '#43BCCD' },
    fonts: { heading: '"Baloo 2", system-ui', body: '"Poppins", system-ui' },
    filterCss: 'contrast(108%) saturate(120%)',
    stickers: [
      { label: 'Balloon', emoji: '🎈' },
      { label: 'Car', emoji: '🚗' },
      { label: 'Monster', emoji: '👾' },
      { label: 'Toy', emoji: '🧸' }
    ],
    frameDefaults: { borderColor: '#43BCCD' }
  },
  {
    key: 'fantasy',
    name: 'Fantasy ✨',
    palette: { bg: '#CDB4DB', fg: '#2a1a2f', a: '#FFC8DD', b: '#BDE0FE', c: '#A2D2FF' },
    fonts: { heading: '"Pacifico", cursive', body: '"Amatic SC", cursive' },
    filterCss: 'brightness(108%) saturate(112%) drop-shadow(0 0 0.25rem rgba(173,216,230,.35))',
    stickers: [
      { label: 'Fairy', emoji: '🧚' },
      { label: 'Moon', emoji: '🌙' },
      { label: 'Butterfly', emoji: '🦋' },
      { label: 'Shooting Star', emoji: '🌠' }
    ],
    frameDefaults: { borderColor: '#BDE0FE' }
  },
  {
    key: 'classic',
    name: 'Classic 🏰',
    palette: { bg: '#FBE7C6', fg: '#443322', a: '#FFD6A5', b: '#FFB5A7', c: '#BDE0FE' },
    fonts: { heading: '"Playfair Display", serif', body: '"Cinzel Decorative", serif' },
    filterCss: 'sepia(35%) contrast(95%) brightness(102%)',
    stickers: [
      { label: 'Film', emoji: '🎬' },
      { label: 'Clock', emoji: '🕰️' },
      { label: 'Carousel', emoji: '🎠' },
      { label: 'Stars', emoji: '✨' }
    ],
    frameDefaults: { borderColor: '#FFB5A7' }
  },
  {
    key: 'girlpower',
    name: 'Girl Power 🌸',
    palette: { bg: '#FF66B3', fg: '#1a1230', a: '#FFD93D', b: '#6A0572', c: '#33A1FD' },
    fonts: { heading: '"Montserrat", sans-serif', body: '"Bebas Neue", cursive' },
    filterCss: 'contrast(115%) saturate(125%)',
    stickers: [
      { label: 'Starburst', emoji: '💫' },
      { label: 'Power', emoji: '💪' },
      { label: 'Waves', emoji: '🌊' },
      { label: 'Sparkle', emoji: '✨' }
    ],
    frameDefaults: { borderColor: '#FF66B3' }
  }
]

export const DEFAULT_THEME_KEY = 'princess'