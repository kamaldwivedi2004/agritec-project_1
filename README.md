# Agritec – Eco Farming & Agriculture Website

A fully responsive React + Tailwind CSS website based on the Agritec design reference.

---

## 📁 Project Structure

```
agritec-website/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Icons.jsx            # All SVG icon components
│   │   ├── TopBar.jsx           # Top contact/social bar
│   │   ├── Navbar.jsx           # Sticky responsive navbar
│   │   ├── Hero.jsx             # Auto-sliding hero with 3 farm images
│   │   ├── QuickContact.jsx     # Email / location / rating strip
│   │   ├── About.jsx            # About section with image + features
│   │   ├── Services.jsx         # 3-column service cards
│   │   ├── Stats.jsx            # Animated counters (196K, 58M, 98K)
│   │   ├── VideoSection.jsx     # Full-bleed video CTA with brush border
│   │   ├── FeedingSection.jsx   # "Feeding the world" two-column
│   │   ├── HowItWorks.jsx       # 4-step tabbed section (dark green)
│   │   ├── Testimonials.jsx     # 3-column customer reviews
│   │   ├── Partners.jsx         # Infinite-scroll partner logos
│   │   ├── RegenerativeFarming.jsx  # Progress bars + image
│   │   ├── Impact.jsx           # Feature checklist grid
│   │   ├── FAQ.jsx              # Accordion FAQ + image with badge
│   │   ├── Contact.jsx          # Contact form + info panel
│   │   ├── Blog.jsx             # Blog grid + newsletter
│   │   ├── Footer.jsx           # 5-column footer + brush border
│   │   └── ScrollToTop.jsx      # Floating scroll-to-top button
│   ├── constants/
│   │   └── images.js            # Centralized Unsplash image URLs
│   ├── hooks/
│   │   └── index.js             # useScrollReveal, useCounter, useProgressReveal, useNavScroll
│   ├── App.jsx                  # Root component – assembles all sections
│   ├── index.js                 # React DOM entry
│   └── index.css                # Global styles + Tailwind + custom CSS
├── tailwind.config.js           # Extended Tailwind theme
├── postcss.config.js
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 16
- npm ≥ 8

### Install & Run

```bash
# 1. Enter the project folder
cd agritec-website

# 2. Install dependencies
npm install

# 3. Start the dev server
npm start
```

The site opens at **http://localhost:3000**.

### Build for Production

```bash
npm run build
```

The optimised output lands in `build/`.

---

## 🎨 Design Tokens

| Token | Value | Usage |
|---|---|---|
| `--green-dark`  | `#0d3b1e` | Primary dark green (navbars, buttons, dark sections) |
| `--green-mid`   | `#1a5c2e` | Mid green (hover states) |
| `--green-light` | `#2d7a3a` | Accent green (tags, links) |
| `--yellow`      | `#e8b800` | Primary accent / CTA yellow |
| `--cream`       | `#f5f0e8` | Warm off-white background |
| `--parchment`   | `#f7f9f4` | Section backgrounds |

Fonts: **Playfair Display** (headings) · **DM Sans** (body) · **Dancing Script** (script overlays)

---

## ✨ Features

- **Hero Slider** – Auto-advances every 6 s with crossfade + Ken Burns zoom; keyboard/click arrows; dot indicators
- **Scroll Reveal** – Every section fades/slides in using a shared `IntersectionObserver` hook
- **Animated Counters** – Numbers count up once the stats section enters the viewport
- **Animated Progress Bars** – CSS transitions triggered on scroll
- **Accordion FAQ** – Smooth max-height toggle
- **Infinite Marquee** – CSS animation for partner logos
- **Sticky Navbar** – Adds shadow on scroll; collapses to hamburger on mobile
- **Contact Form** – Client-side state with success confirmation
- **Responsive** – Mobile-first grid at every breakpoint (sm / md / lg)
- **Brush-stroke Dividers** – SVG clip-path dividers between sections

---

## 📷 Images

All images are sourced from [Unsplash](https://unsplash.com) (free to use).
URLs are centralised in `src/constants/images.js` — swap any URL to use your own photos.

---

## 📦 Dependencies

| Package | Version | Purpose |
|---|---|---|
| react | ^18.2.0 | UI library |
| react-dom | ^18.2.0 | DOM renderer |
| react-scripts | 5.0.1 | CRA build tooling |
| tailwindcss | (via CRA) | Utility CSS |
| autoprefixer | (via CRA) | CSS vendor prefixes |

No additional runtime libraries — all animations are pure CSS / vanilla JS hooks.
