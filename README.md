# Personal Portfolio (Next.js + Tailwind)

A responsive personal portfolio built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. Includes dark mode, smooth section animations, and a downloadable CV.

## Features
- Responsive layout with animated section entrances
- Dark/light theme toggle with persistence
- Downloadable CV (`/CV/Sandali Fernando.pdf`)
- Projects, experience, and skills driven by a single data file
- Smooth scrolling navigation and icon set via React Icons

## Tech Stack
- Next.js 14 (App Router) + React 18 + TypeScript
- Tailwind CSS for styling
- Framer Motion for animations
- React Icons for iconography

## Project Structure
```
app/                 # Global layout and main page
components/          # UI building blocks
  sections/          # Hero, About, Skills, Projects, Experience, Contact
data/portfolioData.ts# Centralized content (name, about, skills, projects, etc.)
public/              # Static assets (images, CV)
tailwind.config.js   # Tailwind setup
```

## Getting Started
1) Install dependencies  
```bash
npm install
```
2) Run the dev server  
```bash
npm run dev
```
3) Open http://localhost:3000

## Customization
- Content: Edit `data/portfolioData.ts` (about text, skills, projects, experience, contact info).
- Images: Add to `public/images/` and reference with `/images/filename.ext`.
- CV: Place your PDF at `public/CV/Sandali Fernando.pdf` (or adjust the `href` in `components/sections/About.tsx`).
- Theme/colors: Tweak `tailwind.config.js` and `app/globals.css` as desired.

## Available Scripts
- `npm run dev` — start development server
- `npm run build` — production build
- `npm run start` — run built app
- `npm run lint` — lint with Next.js ESLint config

## Deployment
Deploy easily on Vercel (auto-detects Next.js). Other Node-friendly hosts work too; run `npm run build` then `npm start`.

## License
MIT — free to use and adapt.

