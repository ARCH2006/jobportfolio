# Archana — Developer Portfolio

A responsive, single-page developer portfolio built with React + Vite.

## Requirements
- Node.js 18+
- npm

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Before publishing — personalize these details
1. In `src/App.jsx`, update `profile.email`, `profile.github`, and `profile.linkedin`.
2. Put your latest resume at `public/Archana-Resume.pdf` (create the `public` folder if needed).
3. Add public GitHub repository URLs and live demo URLs to the relevant project objects in `projects`.
4. Verify the exact project descriptions and feature claims match what you personally implemented.
5. Add the final ICISML 2026 publication URL once it is available.
6. Remove any project you do not want recruiters to evaluate.

## Deploy to Vercel
1. Push this project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel should detect Vite automatically.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

No environment variables or backend are required for this static portfolio.
