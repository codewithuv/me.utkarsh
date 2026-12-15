# Dev Portfolio — React + Three.js (R3F)

A fully animated, responsive portfolio for a full-stack software engineer.
Built with **Vite + React 18**, **@react-three/fiber** + **drei** for the 3D
hero scene, and **framer-motion** for scroll/entrance animations.

## Quick start

```bash
npm install
npm run dev      # start dev server at http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Customize your content (one file)

All text, links, projects, skills, and experience live in:

```
src/constants/index.js
```

Change `PROFILE` (name, roles, tagline, email), `SOCIALS`, `ABOUT`,
`SKILLS`, `PROJECTS` and `JOURNEY` — the UI updates automatically.
Also update the `<title>` in `index.html`.

## Project structure

```
src/
├── main.jsx                 # entry
├── App.jsx                  # page layout
├── index.css                # design tokens + all styles (responsive)
├── constants/index.js       # ← YOUR CONTENT (edit me)
├── hooks/index.js           # typewriter, smooth scroll, scrollspy
└── components/
    ├── Navbar.jsx           # fixed nav, scrollspy, mobile drawer, Connect btn
    ├── Hero.jsx             # headline + typewriter + CTAs
    ├── canvas/HeroScene.jsx # R3F scene: wave field, icosahedron, drift, parallax
    ├── SectionHeading.jsx
    ├── About.jsx
    ├── Skills.jsx
    ├── Projects.jsx
    ├── Journey.jsx            # year-by-year timeline
    ├── CommandPalette.jsx     # ⌘K quick navigation
    ├── Contact.jsx
    └── Footer.jsx
```

## Features

- 3D hero built with react-three-fiber: animated particle wave field,
  pulsing dual wireframe icosahedron (drei `<Float>`), drifting particles,
  eased pointer-parallax camera rig
- Typewriter role cycling with blinking caret
- Working navigation: Home, section links, and the **Connect** button all
  smooth-scroll to their sections (buttons, so they work on touch devices too)
- Scrollspy: the active section is highlighted in the nav
- Mobile: hamburger → slide-in drawer with animated icon and body scroll lock
- framer-motion `whileInView` reveals on every section
- Fully responsive down to small phones (fluid type via `clamp()`,
  full-width CTAs on mobile, `100svh` hero)
- Reduced-motion friendly and keyboard-focus visible

## Deploy

Any static host works: Vercel, Netlify, GitHub Pages, Cloudflare Pages.
For Vercel/Netlify just import the repo — framework preset: **Vite**.

# me.utkarsh
