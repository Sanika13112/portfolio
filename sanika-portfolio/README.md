# Sanika Mane — Portfolio Website

A responsive, dark purple React + Vite portfolio website.

## Run locally

1. Install Node.js (LTS) if it is not already installed.
2. Open this folder in VS Code.
3. Open the terminal in this folder and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
npm run preview
```

The production-ready website is generated in the `dist/` folder. You can deploy it to Vercel, Netlify or GitHub Pages (with the appropriate Vite base path configuration).

## Update your content

- Main content and project details: `src/main.jsx`
- Design and responsive styles: `src/styles.css`
- Profile image: `public/assets/sanika-profile.jpg`
- Resume PDF: `public/Sanika-Mane-Resume.pdf`

## Before publishing

The resume button currently downloads the uploaded `Resume 2026.pdf` as supplied. Review and update that PDF separately if you want its content to match every portfolio update. Check contact details and project links before making the site public.


### Added event and project photos
- `public/achievements/avishkar-poster.jpg` — AVISHKAR 2025 Hybrid Solar–Wind Charger poster.
- `public/achievements/avishkar-team.jpg` — AVISHKAR event/team photo.
- `public/achievements/robonav-prototype.jpg` — ROBONAV prototype photo.
