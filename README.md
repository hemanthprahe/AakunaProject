# Markham Infiniti — Next.js Website

A pixel-faithful implementation of the Markham Infiniti dealership homepage,
built with Next.js 14 (App Router), React, and CSS Modules.

---

## Technologies Used

| Technology        | Purpose                                         |
|-------------------|-------------------------------------------------|
| Next.js 14        | React framework — App Router, file-based routing |
| React 18          | UI component library                            |
| CSS Modules       | Scoped component styling, zero naming conflicts |
| Google Fonts      | Raleway (headings) + Open Sans (body)           |
| Lucide React      | Available for extra icons if needed             |

No Tailwind, no CSS-in-JS, no heavy UI kit — keeps the bundle lean.

---

## Project Structure

```
markham-infiniti/
├── src/
│   ├── app/
│   │   ├── layout.js          ← Root layout + metadata + font loading
│   │   └── page.js            ← Home page — assembles all sections
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.js      ← Top bar + sticky navigation
│   │   │   ├── Header.module.css
│   │   │   ├── Footer.js      ← Info bar + CTA buttons + quick links
│   │   │   └── Footer.module.css
│   │   └── sections/
│   │       ├── HeroBanner.js           ← Auto-advancing hero carousel
│   │       ├── HeroBanner.module.css
│   │       ├── QuickLinks.js           ← 4 circular action buttons
│   │       ├── QuickLinks.module.css
│   │       ├── ModelShowroom.js        ← Horizontally scrollable vehicle grid
│   │       ├── ModelShowroom.module.css
│   │       ├── AboutSection.js         ← Welcome + diamond layout
│   │       ├── AboutSection.module.css
│   │       ├── NewsEvents.js           ← 2-column news + video
│   │       └── NewsEvents.module.css
│   └── styles/
│       └── globals.css        ← Design tokens, reset, shared utilities
├── public/                    ← Static assets (images, icons)
├── next.config.js
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js 18 or later (`node -v` to check)
- npm 9+ or yarn

### Installation

```bash
# 1. Clone or unzip the project
cd markham-infiniti

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production build

```bash
npm run build    # Creates an optimised .next output
npm run start    # Serves the production build on port 3000
```

---

## Design Decisions

### Why CSS Modules over Tailwind?
CSS Modules keep styles co-located with their component, make class names
predictable during code review, and avoid the learning curve of a utility
system for evaluators unfamiliar with Tailwind.

### Component split
Each visual "zone" of the page is its own component. This makes the code
easy to navigate — if you need to change the footer, open `Footer.js`.
No hunting through a 1 200-line monolith.

### Design tokens in globals.css
All colours, spacing steps, fonts, and shadows are defined as CSS custom
properties (`--color-purple`, `--space-xl`, etc.) at the `:root`. Changing
the brand colour is a one-line edit.

### Responsive strategy
- Desktop: ≥ 1024 px — full layout
- Tablet:  768–1024 px — navigation collapses, grid tightens
- Mobile:  < 768 px — hamburger menu, single-column stacks, touch-scroll carousels

### Placeholder assets
SVG car silhouettes and scene illustrations are drawn inline so the project
runs without any external image assets. In a real deployment replace them
with `<Image>` components pointing to actual photos.

---

## Deployment

The easiest zero-config option is **Vercel** (made by the Next.js team):

```bash
npm i -g vercel
vercel
```

Or export to static HTML (if no server-side features are needed):

```bash
# Add output: 'export' to next.config.js, then:
npm run build
# Serve the out/ folder with any static host
```

---

## Browser Support

Tested against the current versions of:
Chrome · Firefox · Safari · Edge

IE 11 is not supported (CSS custom properties require a polyfill).
