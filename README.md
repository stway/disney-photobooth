# Disney‑Inspired Photobooth & Polaroid (Client‑only)

A beautiful, theme‑switching photobooth with Polaroid maker. No copyrighted assets are included; all themes are original, inspired by moods you provided.

## ✨ Features
- Name screen → Studio
- Theme switcher: Princess, Adventure, Pixar, Fantasy, Classic, Girl Power
- Photobooth (webcam) with live filters + capture to gallery
- Polaroid composer with frame color/thickness, caption in theme fonts, sticker tray per theme
- Tailwind UI, Framer Motion transitions
- Download PNG

## 🚀 Run locally
```bash
npm install
npm run dev
```
Open the local URL from your terminal.

## 📦 Build
```bash
npm run build && npm run preview
```

## 🌐 Deploy to GitHub Pages
```bash
# one-time: set your repo remote first, then
npm run build
npm run deploy
```
Push the repo to GitHub and enable Pages (deploys from `gh-pages` branch created by the script).

## ✅ Notes
- Works best in Chrome. Allow camera permission.
- Fonts are loaded from Google Fonts in `index.html`.
- You can add more themes in `src/theme/themes.ts`.