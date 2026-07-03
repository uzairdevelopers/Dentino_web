# 🦷 Dentino — Premium Dental Clinic Landing Page

A fully responsive, production-quality landing page for **Dentino**, a modern dental clinic. Built with **HTML5**, **CSS3**, and **Vanilla JavaScript** — no frameworks, no libraries.

## ✨ Features

### Sections
- **Sticky Navigation** — with mobile hamburger menu and smooth scroll
- **Hero Section** — floating badge card, trust indicators, CTA buttons
- **Features** — 4 benefit cards with hover animations
- **About** — clinic story with play button overlay and animated counters
- **Services** — 6 service cards with hover effects
- **CTA Banner** — gradient background with tooth illustration
- **Testimonials** — auto-playing carousel with touch/drag support
- **Why Choose Dentino** — checklist with icon highlights
- **Meet Our Doctors** — 4 doctor cards with social overlay
- **Blog/Insights** — 3 article cards with category tags
- **FAQ** — accordion with smooth open/close (one at a time)
- **Contact** — validated form + clinic info + map placeholder
- **Footer** — links, services, newsletter signup, social icons

### JavaScript Interactions
- Mobile menu toggle (hamburger)
- Sticky navbar on scroll
- Active navigation highlight based on scroll position
- Smooth scrolling for all anchor links
- Scroll reveal animations (IntersectionObserver)
- FAQ accordion (single open)
- Testimonials carousel with autoplay, touch, and keyboard nav
- Animated number counters
- Back-to-top button with fade-in
- Form validation (real-time + submit)
- Button ripple effect
- Newsletter form handling
- Lazy loading images
- Parallax effect on hero

## 🎨 Design System

### Colors
| Token | Value |
|-------|-------|
| Primary Blue | `#2563EB` |
| Light Blue | `#EFF6FF` |
| Dark Navy | `#0F172A` |
| Light Gray | `#F8FAFC` |

### Typography
- **Font:** Poppins (Google Fonts)
- Scale: xs (0.75rem) → 6xl (4.5rem)

### UI Elements
- Pill-shaped buttons with gradient backgrounds
- 20px border-radius cards with soft shadows
- Glassmorphism floating card
- Hover lift effects on all cards
- Blue accent glow on focus states

## 📁 Folder Structure

```
dentino/
├── index.html
├── css/
│   ├── style.css          # Main stylesheet
│   ├── animations.css      # Animations & transitions
│   └── responsive.css      # Responsive breakpoints
├── js/
│   ├── script.js           # Core functionality
│   ├── slider.js           # Testimonials carousel
│   └── animation.js        # Scroll reveal & effects
├── assets/
│   ├── images/             # Placeholder images
│   ├── icons/              # Favicon SVG
│   └── logo/               # Brand assets
└── README.md
```

## 🚀 Getting Started

1. Clone or download the project.
2. Open `index.html` in your browser.
3. *Optional* — Replace placeholder SVGs in `assets/images/` with real photographs.

No build tools, no package managers, no server required.

## 📱 Responsive Breakpoints

| Device | Width |
|--------|-------|
| Desktop | 1440px+ |
| Laptop | 1024px – 1200px |
| Tablet | 768px |
| Mobile | 480px |
| Small | 360px |

## 🧪 Performance

- Semantic HTML5 with ARIA attributes
- SEO-friendly meta tags and Open Graph
- Vanilla JS only — zero dependencies
- Native lazy loading for images
- CSS `will-change` and GPU-accelerated animations
- `prefers-reduced-motion` support
- Print stylesheet included

## 📄 License

MIT — free for personal and commercial use.

---

Built with ❤️ for healthy smiles.
