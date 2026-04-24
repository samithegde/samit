# Samit Hegde — Portfolio

A minimalist portfolio site built with React, TypeScript, Tailwind CSS, and Vite.

## Stack

- **React 18** + **TypeScript**
- **Tailwind CSS** for utility styling
- **React Router v6** for client-side routing
- **Vite** for dev server and bundling
- **Roboto Slab** font (Google Fonts)
- **Wingdings** for decorative icons + animations

## Getting started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project structure

```
samit-portfolio/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── postcss.config.js
└── src/
    ├── main.tsx          # Entry point
    ├── App.tsx           # Router + layout
    ├── index.css         # Global styles + CSS vars
    ├── hooks/
    │   └── useFadeIn.ts  # Staggered fade-in hook
    ├── components/
    │   ├── Navbar.tsx
    │   ├── Footer.tsx
    │   ├── WingBackground.tsx
    │   └── WingDivider.tsx
    └── pages/
        ├── Home.tsx
        ├── About.tsx
        ├── Projects.tsx
        ├── Blog.tsx
        └── Contact.tsx
```

## Customising

- **Links** — update GitHub/Devpost/LinkedIn URLs in each page and in `Footer.tsx`
- **Email** — replace `samit@example.com` in `Contact.tsx`; hook up a real form service like [Formspree](https://formspree.io) or [EmailJS](https://emailjs.com)
- **Projects** — edit the `projects` array in `Projects.tsx`
- **Blog posts** — edit the `posts` array in `Blog.tsx`
- **Experience / skills** — edit the arrays in `About.tsx`
- **Colors** — tweak CSS variables in `src/index.css` under `:root`

## Deploying

Works out of the box on **Vercel**, **Netlify**, or any static host.

```bash
npm run build   # outputs to /dist
```

For Vercel: just push to GitHub and import the repo — zero config needed.
