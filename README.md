# ورق — Waraq

### A Digital Library for Urdu Literature

> لفظوں کی دنیا، یادوں کا سفر

Waraq is a modern digital library designed to celebrate Urdu
literature through an elegant, accessible and immersive reading
experience.

The platform brings together books, poetry, prose and author
biographies in a beautifully crafted right-to-left interface.

This project features a fictional literary author, Mehr Ara Sahar
(مہر آرا سحر), and a demonstration collection of Urdu literature.

---

## Features

### Digital Library

- Interactive digital bookshelf
- Book browsing and category filtering
- Individual book detail pages
- Downloadable PDF books
- Chapter-based reading

### Reading Experience

- Dedicated distraction-free reader
- Adjustable typography
- Multiple reading themes
- Fullscreen reading
- Reading progress tracking
- Continue reading functionality
- Reading history

### Poetry Collection

- Urdu Ghazals and Nazms
- Interactive poetry slider
- Poetry search and filtering
- Save favourite poetry
- Copy and share functionality

### Personal Library

- Saved books
- Saved poetry
- Reading history
- Persistent local bookmarks

### Search

- Urdu text search
- Roman Urdu search support
- Search suggestions
- Highlighted search results

### User Experience

- Right-to-left layout
- Urdu Nastaliq typography
- Responsive design
- Desktop scroll animations
- Custom cursor
- Magnetic buttons
- Page transitions
- Reduced-motion support

### SEO and Accessibility

- Dynamic page metadata
- Canonical URLs
- Open Graph metadata
- Structured data
- XML sitemap
- Robots configuration
- Semantic HTML
- Keyboard accessibility

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Application framework |
| React 19 | User interface |
| JavaScript | Application logic |
| CSS3 | Styling and responsive layouts |
| GSAP | Animations |
| ScrollTrigger | Scroll-based interactions |
| Lenis | Smooth scrolling |
| Lucide React | Icons |
| LocalStorage | Client-side persistence |
| Playwright | Automated browser testing |
| ESLint | Code quality |

---

## Design System

The visual identity combines traditional Urdu literature with
contemporary digital design.

### Colour Palette

| Colour | Hex |
|---|---|
| Ivory | `#F5F0E6` |
| Maroon | `#641F32` |
| Gold | `#B49A65` |
| Ink | `#1C1917` |
| Sand | `#D9CFC0` |
| Muted | `#665D54` |

### Typography

- Noto Nastaliq Urdu
- Cormorant Garamond

---

## Pages

| Page | Route |
|---|---|
| Homepage | `/` |
| Library | `/library` |
| Book Details | `/books/[id]` |
| Book Reader | `/reader/[id]` |
| Poetry | `/poetry` |
| Author Biography | `/about` |
| Bookmarks | `/bookmarks` |
| Search | `/search` |
| Contact | `/contact` |
| Print | `/print` |

---

## Project Structure

```text
waraq-library/
├── public/
│   ├── images/
│   └── pdfs/
├── src/
│   ├── app/
│   ├── components/
│   │   ├── animations/
│   │   ├── author/
│   │   ├── bookmarks/
│   │   ├── books/
│   │   ├── layout/
│   │   ├── library/
│   │   ├── poetry/
│   │   ├── reader/
│   │   ├── search/
│   │   ├── sections/
│   │   └── ui/
│   ├── data/
│   ├── lib/
│   └── styles/
├── tests/
├── ARCHITECTURE.md
├── DESIGN_SYSTEM.md
├── PROJECT_PLAN.md
├── TASKS.md
├── next.config.mjs
├── playwright.config.js
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js 20.9 or later
- npm
- Git

### Install Dependencies

```bash
npm ci
```

### Start Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Create a Production Build

```bash
npm run build
```

### Start Production Server

```bash
npm run start
```

---

## Testing

Waraq uses Playwright for automated desktop and mobile
browser testing.

### Install Testing Browser

```bash
npx playwright install chromium
```

### Run Automated Tests

```bash
npx playwright test
```

### View Testing Report

```bash
npx playwright show-report
```

### Run ESLint

```bash
npm run lint
```

### Test Coverage

- Page availability
- Homepage content
- Urdu language and RTL direction
- Library book links
- Book detail pages
- Reader availability
- PDF file validation
- Urdu and Roman Urdu search
- Poetry archive
- Bookmark persistence
- Contact form availability
- Responsive layout overflow
- Custom 404 page
- Sitemap and robots files
- Homepage browser errors

The initial automated suite contains 100 desktop and mobile
test cases.

---

## Performance

Performance improvements include:

- Static page generation
- Next.js image optimization
- Responsive image sizing
- Font optimization
- Conditional desktop animations
- Lazy loading of selected components
- Native CSS scroll progress animations
- Reduced layout shifts

### Production Performance Results

Measured using Google PageSpeed Insights on the deployed homepage.

| Metric | Mobile | Desktop |
|---|---:|---:|
| Performance Score | 94 | 96 |
| First Contentful Paint | 1.1s | 0.3s |
| Largest Contentful Paint | 2.6s | 0.7s |
| Total Blocking Time | 70ms | 10ms |
| Cumulative Layout Shift | 0.08 | 0.002 |
| Speed Index | 2.8s | 2.0s |

### Mobile Lighthouse Audit

- Accessibility — 100/100
- Best Practices — 100/100
- SEO — 100/100

The deployed homepage exceeded the performance target
of 90 on both mobile and desktop in the recorded lab tests.

---

## Data Storage

Waraq currently uses browser LocalStorage to preserve:

- Bookmarks
- Saved poetry
- Reading preferences
- Reading progress
- Reading history

No user account is required.

Saved information is specific to the current browser and device.
Clearing browser storage removes locally saved information.

The contact form is currently a demonstration interface.

---

## Documentation

- [Project Plan](PROJECT_PLAN.md)
- [Architecture](ARCHITECTURE.md)
- [Design System](DESIGN_SYSTEM.md)
- [Development Tasks](TASKS.md)

---

## Future Enhancements

- User authentication
- Cloud-synchronised bookmarks
- Content management dashboard
- Database integration
- Audio poetry
- Offline reading support
- Progressive Web App
- Advanced search capabilities
- Multiple author support

---

## Developer

**Maheen**

Designed and developed as a personal portfolio project
exploring Urdu typography, digital publishing, frontend
development and interactive web experiences.

---

**ورق — اردو ادب کا ڈیجیٹل ورثہ**
## Live Website

[Visit Waraq Urdu Library](https://waraq-urdu-library.netlify.app)

## Project Documentation

- [Case Study](./CASE_STUDY.md)
- [Architecture](./ARCHITECTURE.md)
- [Design System](./DESIGN_SYSTEM.md)