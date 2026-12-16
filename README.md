# Drakonosinc

Official studio website, game showcases, Unity tools roadmap, and legal policies for mobile and PC releases by **Drakonosinc**.

## Live Links

- **Website (EN):** https://drakonosinc.github.io/
- **Sitio Web (ES):** https://drakonosinc.github.io/es/
- **Privacy Policy (Google Play / App Store):** https://drakonosinc.github.io/privacy-policy/
- **Authorized Digital Sellers:** https://drakonosinc.github.io/app-ads.txt
- **Support:** drakonosinc.dev@gmail.com

---

## Local Development

> On Windows PowerShell, use `npm.cmd` / `npx.cmd` if script execution policy blocks `.ps1` wrappers.

```powershell
# Install dependencies
npm.cmd install

# Start local dev server (http://localhost:4321)
npm.cmd run dev

# Type-check and build static site into ./dist
npx.cmd astro check
npm.cmd run build
```

---

## Adding a New Game

You don't need to edit HTML or layouts to add a game:

1. Add cover and screenshot images in `public/images/games/`.
2. Create a new JSON file in `src/content/games/<slug>.json` following the schema in `src/content.config.ts` (you can duplicate `src/content/games/2048.json` as a template).
3. Include `platforms` (`"android"`, `"ios"`, `"pc"`), `storeLinks`, `trailerUrl` (YouTube URL, optional), `screenshots`, and `changelog`.

Astro automatically generates `/games/<slug>/` and `/es/games/<slug>/` and lists the game on the home showcase and filters.

---

## Adding a Unity Asset

1. Add cover/screenshots in `public/images/assets/`.
2. Create a JSON file in `src/content/unity-assets/<slug>.json` matching the `unityAssets` schema in `src/content.config.ts`.

Astro automatically populates the Unity Assets page (`/assets/` and `/es/assets/`) and generates `/assets/<slug>/`.

---

## GitHub Pages Deployment (One-Time Setup)

This repository deploys automatically on every push to `main` via `.github/workflows/deploy.yml`:

1. Go to your repository on GitHub: **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
