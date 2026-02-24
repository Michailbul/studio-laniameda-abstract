# Studio Laniameda Abstract

Animated landing page for Studio Laniameda built with Next.js and GSAP.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
npm run start
```

## Deploy on Vercel

1. Push this repository to GitHub.
2. In Vercel, import `Michailbul/studio-laniameda-abstract`.
3. Framework preset: `Next.js` (auto-detected).
4. Build command: `npm run build`.
5. Output directory: leave default.

## Iframe Preview (Live Animation)

This project is configured to run inside an iframe with live animation on the homepage:

- The response CSP includes `frame-ancestors *`.
- The background video uses `autoPlay`, `muted`, and `playsInline` for iframe/mobile compatibility.

Example embed:

```html
<iframe
  src="https://YOUR-VERCEL-URL/"
  title="Studio Laniameda Preview"
  style="width:100%;height:100vh;border:0"
  allow="autoplay; fullscreen"
  loading="eager"
></iframe>
```
