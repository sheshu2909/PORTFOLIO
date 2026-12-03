# SHESHURAAJ D — Premium Personal Portfolio

A dark, premium, Awwwards-style portfolio for **SHESHURAAJ D** — cybersecurity
student and technology enthusiast. Built with React 18, JavaScript, Tailwind CSS,
Framer Motion, Lucide React and Vite.

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

Requires Node 18+.

## Update your information

Everything personal lives in **`src/config/siteConfig.js`**:

- `profile` — name, brand name, role, hero/about copy, email and phone.
- `socialLinks` — LinkedIn, GitHub, Instagram, WhatsApp, mailto and tel URLs.
- `navLinks` — navigation labels and section anchors.
- `skills` — skill groups and honest beginner/fundamental levels.
- `interests` — the five areas of interest.
- `projects` — project titles, categories, descriptions, features, preview
  photography and alt text.
- `showcaseItems` — showcase card titles, tags, descriptions, alt text and
  locally bundled photography.
- `contactCards` — contact + social cards shown in the contact section.

### Photography

The showcase and project cards use real photography from
[Unsplash](https://unsplash.com) and [Pexels](https://www.pexels.com), downloaded
into `src/assets/showcase` and `src/assets/projects` so the site never depends
on a third-party image host at runtime. To swap an image, replace the matching
file and update its `alt` text in `showcaseItems` or `projects`.

## Structure

```
src/
├── App.jsx                 # page composition + smooth anchor handling
├── index.css               # theme, global styles, keyframes
├── config/siteConfig.js    # ← all editable content
├── components/
│   ├── layout/             # Navbar, Footer
│   ├── sections/           # Hero, Showcase, About, Skills, Interests, Projects, Contact
│   ├── effects/            # CharReveal (character-by-character scroll reveal)
│   ├── visuals/            # HeroVisual (security console)
│   └── ui/                 # Magnetic, SectionHeading, TiltCard, WhatsAppIcon
```

## Highlights

- Oversized gradient typography with Bricolage Grotesque headings and Inter body
  text, including variable-weight hover states.
- Interactive security-console hero with mouse-follow 3D tilt and live-scan
  details.
- Interactive showcase grid using locally bundled, real photography from
  Unsplash, with pointer tilt and a moving spotlight.
- Character-by-character scroll reveal in the About section.
- Sticky-stacking project cards with real preview photography and
  scale-on-scroll animation.
- Magnetic buttons, staggered reveals and premium hover states.
- Fully responsive from 320px phones to ultra-wide displays, with no
  horizontal overflow.
- All photography is stored locally in `src/assets` and loaded lazily, so
  nothing depends on a third-party image host at runtime.
- Accessible labels, keyboard-friendly links, and `prefers-reduced-motion`
  support.

## Deployment

The site is a static Vite build. Deploy the `dist/` folder to Vercel, Netlify,
GitHub Pages, Cloudflare Pages or any static host. No server-side code required.

For GitHub Pages, set the Vite `base` option to your repository path if the site
is not served from the domain root.
