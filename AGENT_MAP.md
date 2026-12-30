# SDOES Website — Token-Safe Agent Map

Read this first before searching `SDES_website`.

## Root & Config
- `index.html` — Title + `/sdes-logo.png` favicon & `apple-touch-icon`.
- `vercel.json` — SPA rewrite (`/(.*) -> /index.html`), `no-cache` headers for `/index.html` and `/version.json`.
- `package.json` — React 19 + Vite 8 + Tailwind v4 + Framer Motion + Lucide.

## Public Assets & Builds (`public/`)
Do **not** move these files — live URLs, scripts, and auto-updater depend on them:
- `public/version.json` — Auto-updater manifest checked by desktop apps (`version`, `date`, `notes`, platform URLs).
- `public/SDES_V3_Setup.exe` — Latest Windows installer (NSIS).
- `public/SDES_V3_amd64.deb` — Debian/Ubuntu package.
- `public/SDES_V3_x86_64.rpm` — Fedora/openSUSE package.
- `public/install-sdes-linux.sh` / `public/install-sdes-mac.command` — Shell/macOS installer scripts.
- `public/sdes-browser-extension.zip` — Synced v1.5.0 browser extension.
- `public/sdes-mobile-companion.apk` — Android companion APK.
- `public/sdes-logo.png` — Brand `S` icon (`128x128`, 20 KB).
- `public/frames/`, `public/videos/` — Scroll showcase media.

## Source (`src/`)
- `src/App.tsx` — Routes (`/`, `/setup`, `/possibilities`, `/login`), landing sections, footer (`<SdesWordmark />`).
- `src/index.css` — Theme CSS, glass helpers, `@keyframes sdes-e-blink` (blinking red `E`).
- `src/lib/supabaseConfig.ts` — Env-driven `VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY` (no hardcoded secrets) + `localStorage` session helpers.
- `src/pages/LoginPage.tsx` — `/login` Supabase Auth (Google + Email/Password), validates loopback callback (`127.0.0.1`/`localhost`) and redirects tokens back to desktop app.
- `src/pages/SetupGuidePage.tsx` / `PossibilitiesPage.tsx` — Secondary pages.
- `src/pages/PrivacyPolicyPage.tsx` — `/privacy` public Privacy Policy (Google OAuth & local-first disclosure).
- `src/pages/TermsPage.tsx` — `/terms` public Terms & Conditions.
- `public/robots.txt` & `public/sitemap.xml` — SEO crawler directives & sitemap.
- `src/components/Navbar.tsx` — Logo + `<SdesWordmark />`, nav links, **Sign In** pill, **Download SDOES**, theme toggle, mobile drawer.
- `src/components/SdesWordmark.tsx` — Reusable gradient `S`/`D`/`S` + bright blinking red `E`.
- `src/components/Hero.tsx` — Main hero banner using `<SdesWordmark />`.
- `src/components/DownloadModal.tsx` — Tester access code gate (SHA-256 hashed only), direct download button & terminal commands (Privacy Policy shown during **installation**, not pre-download).
- `src/components/DownloadCard.tsx`, `GlobalBackground.tsx`, `CanvasSequence.tsx`, `ParticleCanvas.tsx`, `TerminalPanel.tsx`, `WorkflowSection.tsx` — Landing UI components.
- `src/context/ThemeContext.tsx` — Light/dark toggle state.
