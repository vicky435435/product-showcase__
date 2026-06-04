# TechZone — Mini Product Showcase Website

A modern, responsive electronics e-commerce website built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Live Demo
> Run locally using the steps below.

---

## 📦 Project Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/product-showcase.git

# Navigate to project directory
cd product-showcase

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production
```bash
npm run build
npm start
```

---

## ✅ Features Implemented

- **Home Page** — Hero section, category grid, featured products, and USP section
- **Product Listing Page** — Product grid with search, category filter, price range slider, and sort options
- **Product Detail Page** — Product image, description, specifications table, rating, pricing with discount
- **Cart Page** — Add/remove items, quantity update, order summary with GST and shipping calculation
- **Login Page** — Email/password login, sign up toggle, guest user login, form validation
- **About & Contact Page** — Company stats, team section, values, and contact form
- **Persistent Cart** — Cart state saved in localStorage using Zustand persist middleware
- **Responsive Design** — Mobile-first design using Tailwind CSS
- **SEO** — Metadata, Open Graph tags, semantic HTML, proper heading hierarchy (H1-H3)

---

## 🏗️ Architectural Decisions

### Next.js App Router
Used the App Router for file-based routing, server components by default, and layout nesting.

### TypeScript
Strict typing throughout — interfaces for `Product`, `CartItem`, `User`, `FilterState` defined in `src/types/index.ts`.

### State Management — Zustand
- `cartStore.ts` — manages cart items, quantities, totals with localStorage persistence
- `authStore.ts` — manages user login state with localStorage persistence

### Component Structure 

src/
├── app/              # Pages (App Router)
├── components/
│   ├── layout/       # Navbar, Footer
│   ├── products/     # ProductCard, AddToCartButton
│   └── ui/           # Reusable UI components
├── data/             # Static product JSON data
├── store/            # Zustand stores
└── types/            # TypeScript interfaces


### Static Data
Used static JSON data in `src/data/products.ts` with 12 products across 5 categories as per assignment requirements.

### SEO Implementation
- `generateMetadata()` used on each page for dynamic titles and meta descriptions
- Semantic HTML tags (`<section>`, `<main>`, `<nav>`, `<footer>`, `<h1>`-`<h3>`)
- `next/image` for optimized image loading with proper `alt` tags
- Proper heading hierarchy maintained across all pages

---

## 🤖 AI Tools Utilized During Development

| Tool | Usage |
|------|-------|
| **Claude (Anthropic)** | Primary AI assistant — used for component architecture planning, generating TypeScript interfaces, writing page components, debugging hydration errors, fixing icon import issues, and overall code structure guidance |
| **GitHub Copilot** | Inline code suggestions and autocompletion during development |

> AI-assisted development significantly accelerated the development process while maintaining clean, modular, and production-grade code quality.

---

## 📋 Assumptions & Limitations

- No real backend or database — all product data is static JSON
- Payment/checkout flow is UI only — no actual payment gateway integrated
- Authentication is simulated — no real API call, credentials stored in localStorage
- Images sourced from Unsplash (free to use)
- Cart persists in localStorage — clears on browser data wipe

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 14 | React framework with App Router |
| TypeScript | Type safety |
| Tailwind CSS | Styling and responsive design |
| Zustand | State management |
| Lucide React | Icons |
| next/image | Optimized images |

---

## 👨‍💻 Developed By

**Ramkrushna Maneshwar**  
Frontend Developer  
[GitHub](https://github.com/vicky435435) | [Portfolio](https://ramkrushnamaneshar.netlify.app)