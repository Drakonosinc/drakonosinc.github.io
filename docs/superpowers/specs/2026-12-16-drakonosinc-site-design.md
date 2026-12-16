# Drakonosinc Website Design Specification

**Date:** 2026-12-16  
**Project:** `drakonosinc.github.io`  
**Brand Name:** `Drakonosinc` (single word across all UI, legal copy, metadata, and docs)

---

## 1. Intent & Why

Transform the existing minimal static site into a scalable, modular studio hub for **Drakonosinc** that:
1. Preserves legal compliance endpoints required by Google Play, Apple App Store, and AdMob (`/privacy-policy/` and `/app-ads.txt`).
2. Serves as an atmospheric studio showcase ready for the initial 4 mobile titles (*2048*, *Memory Arcade*, *Sudoku*, *Trivia Quiz*), future PC titles, and future Unity Engine assets.
3. Supports English and Spanish across the entire site with a clean architecture ready to add more languages.

## 2. Goals, Non-Goals & Anti-Goals

- **Goals:**
  - Modular content-driven pages where adding a new game or Unity Asset only requires creating a JSON file and images.
  - Dedicated game detail pages (`/games/<slug>/` and `/es/games/<slug>/`) with cover art, store links / Coming Soon states, trailer embed support, screenshot gallery with native `<dialog>` lightbox, features, and expandable release notes.
  - 100% bilingual UI (`/` for English, `/es/` for Spanish) with `/privacy-policy/` preserving `?lang=en|es`, browser auto-detection, and interactive `EN | ES` toggle.
  - Zero-effort GitHub Pages deployment via GitHub Actions.
- **Non-Goals:**
  - Backend server, user accounts, database, or client-side SPA routing overhead.
  - Full-blown Unity Asset Store checkout (external links to Asset Store / GitHub / Docs only).
- **Anti-Goals:**
  - Breaking `/privacy-policy/` or `/app-ads.txt` URLs.
  - Hard-to-read full 8-bit pixel fonts for body paragraphs or legal text.

## 3. Aesthetic Direction — Refined Atmospheric Pixel-Art

Inspired by *Kingdom Two Crowns* and *Sons of Valhalla*:
- **Fixed Nocturnal Palette:** Deep midnight indigo (`#070b14`, `#0c1220`, `#11192c`), slate borders, warm torchlight gold/amber accents (`#fbbf24`, `#f59e0b`), ember crimson highlights (`#e11d48`), and high-contrast mist text (`#f1f5f9`, `#cbd5e1`, `#94a3b8`).
- **Typography:** `Pixelify Sans` for brand wordmark, display headings, and badges; `Inter` for body copy, features, changelogs, and legal text.
- **Bespoke Visuals:** Nocturnal Nordic pixel-art hero scene, pixel-art dragon crest SVG (`BrandMark` & `favicon.svg`), and 4 atmospheric pixel-art cover illustrations for the launch lineup.

## 4. Architecture & Approaches Considered

1. **Astro + Tailwind CSS v4 (Selected):** Compiles Content Collections (`games`, `unityAssets`) and modular `.astro` components into zero-overhead static HTML/CSS, supports clean i18n routing, and deploys cleanly via `withastro/action` to GitHub Pages.
2. **Pure HTML/CSS/JS (Rejected):** Does not scale across 4+ game pages × multiple languages + shared navigation + Unity Assets without copy-paste duplication.
3. **React / Next.js (Rejected):** Adds unnecessary client JS bundle weight and static-export complexity for a content-driven studio showcase.

## 5. Key Routes

- `/` & `/es/` — Studio Home (Atmospheric Hero, Games Showcase with All/Mobile/PC filters, Unity Assets roadmap teaser, About & Contact)
- `/games/<slug>/` & `/es/games/<slug>/` — Dedicated Game Detail pages
- `/assets/` & `/es/assets/` (+ `/assets/<slug>/` when assets exist) — Unity Assets & Tools
- `/privacy-policy/` & `/es/privacy-policy/` — Bilingual Privacy Policy preserving `?lang=` & auto-detection
- `/app-ads.txt` — Served verbatim from `public/app-ads.txt`
