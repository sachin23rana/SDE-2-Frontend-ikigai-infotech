# LUXE — Luxury Editorial E-Commerce

A high-fidelity luxury fashion e-commerce storefront built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, and **Zustand**. The project demonstrates a complete editorial shopping experience — from browsable collections and product detail pages to a persistent cart, wishlist, and checkout flow — all powered by a free public API with no backend required.

---

## Live Features

- **Editorial Homepage** — Full-screen hero, "Shop by Category" cards (Men / Women / Accessories), featured products, and new arrivals
- **Collections** — Filterable product grid by gender, category (Ready-to-Wear / Accessories), subcategory, max price, and sort order
- **Product Detail** — Image gallery, size/colour selector, add-to-cart, wishlist toggle, and related products
- **Persistent Cart** — Slide-in cart drawer with quantity management; state survives page refresh via `localStorage`
- **Wishlist** — Toggle any product; count badge shown in the navbar
- **Search** — Full-text search across all fetched products
- **Contact Us** — Contact form that submits to a dummy API; includes founder contact info and FAQ
- **Checkout & Order Confirmation** — Multi-step checkout form with a confirmation screen
- **Account** — Order history page (mock data)
- **Dark / Light Mode** — Manual toggle persisted to `localStorage`; implemented with Tailwind v4's `@custom-variant` directive so it is fully independent of the OS system preference

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 16** (App Router) | File-based routing, `"use client"` boundary, `next/image`, `next/font` |
| Language | **TypeScript 5** | Strict typing across all components, API responses, and store slices |
| Styling | **Tailwind CSS v4** | CSS-first config, `@custom-variant` dark mode, utility-first with zero runtime |
| State Management | **Zustand 5** + `persist` middleware | Lightweight, zero-boilerplate, cart & wishlist survive hard refreshes |
| Data / API | **DummyJSON** (`dummyjson.com`) | Free public REST API; 8 fashion categories, ~80 products |
| Icons | **Lucide React** | Consistent, tree-shakable icon set |
| Fonts | **next/font/google** — `Playfair Display` + `Plus Jakarta Sans` | Zero layout shift, self-hosted by Next.js |

---

## Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout — fonts, Navbar, Footer, CartDrawer
│   ├── globals.css             # Tailwind v4 import + @custom-variant dark mode
│   ├── page.tsx                # Homepage
│   ├── collections/page.tsx    # Filterable product grid
│   ├── products/[id]/page.tsx  # Dynamic product detail
│   ├── search/page.tsx         # Search results
│   ├── contact/page.tsx        # Contact form + founder info + FAQ
│   ├── checkout/page.tsx       # Checkout form
│   ├── order-confirmation/     # Post-purchase screen
│   └── account/page.tsx        # Order history
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Nav, search, theme toggle, cart & wishlist icons
│   │   ├── Footer.tsx
│   │   └── CartDrawer.tsx      # Slide-in cart with quantity controls
│   └── products/
│       └── ProductCard.tsx     # Reusable card used across all grids
│
├── lib/
│   ├── api.ts                  # DummyJSON fetch utilities, category mapping, price scaling
│   ├── types.ts                # Product, CartItem, Order interfaces
│   ├── data.ts                 # Static category cards + mock order data
│   └── store/
│       ├── cartStore.ts        # Zustand cart store with persist middleware
│       └── wishlistStore.ts    # Zustand wishlist store with persist middleware
│
├── next.config.ts              # next/image remote patterns (Unsplash, DummyJSON CDN)
├── tailwind.config.ts          # Tailwind theme tokens
└── tsconfig.json
```

---

## Data Architecture

All product data is fetched at runtime from the [DummyJSON API](https://dummyjson.com). No backend, database, or build-time generation is required.

```
DummyJSON category  →  Our category          Subcategory   Gender
─────────────────────────────────────────────────────────────────
mens-shirts         →  Ready-to-Wear         Shirts        Men
womens-dresses      →  Ready-to-Wear         Dresses       Women
tops                →  Ready-to-Wear         Tops          Women
mens-shoes          →  Accessories           Shoes         Men
womens-shoes        →  Accessories           Shoes         Women
womens-bags         →  Accessories           Bags          Women
womens-jewellery    →  Accessories           Jewellery     Women
sunglasses          →  Accessories           Eyewear       Unisex
```

**Price scaling** — DummyJSON prices are in the $10–$200 range. A multiplier (`price × 1.6`, rounded to nearest $5`) scales them to editorial luxury pricing.

**Badges** — Automatically derived: `TOP RATED` for rating ≥ 4.8, `SALE` for discount ≥ 15%.

---

## Dark Mode Implementation

Tailwind v4 defaults dark mode to the OS media query. To make the manual toggle work correctly, a single line in `globals.css` overrides this:

```css
@import "tailwindcss";

/* Class-based dark mode — independent of OS preference */
@custom-variant dark (&:where(.dark, .dark *));
```

The Navbar stores the user's preference in `localStorage` and adds/removes the `.dark` class on `<html>`. All `dark:` utility classes across the app respond to this class, not the OS setting.

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/luxe-editorial-ecommerce.git
cd luxe-editorial-ecommerce

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## Key Design Decisions

**Why Zustand over Redux Toolkit?**
The cart and wishlist are the only shared state in this app. Zustand's `create` + `persist` pattern achieves this in ~50 lines per store with no boilerplate reducers, actions, or providers.

**Why a public API instead of mock JSON files?**
DummyJSON returns realistic product data (images, pricing, ratings, discounts) across 8 named fashion categories. This allowed building real filter/sort/search logic rather than hand-crafting static fixtures.

**Why Next.js App Router?**
Dynamic route params in App Router (`products/[id]`) are `Promise`-based in Next.js 15+, which required using `React.use(params)` in client components — a real-world pattern worth demonstrating.

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| Collections | `/collections` |
| Product Detail | `/products/[id]` |
| Checkout (3-step) | `/checkout` |
| Order Confirmation | `/order-confirmation` |
| Account + Wishlist | `/account` |
| Search | `/search?q=...` |

---

## Tech Stack

| Tool | Role |
|------|------|
| Next.js 15 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS v4 | All styling |
| Zustand + persist | Cart & Wishlist state |
| lucide-react | Icons |
| next/font | Playfair Display + Plus Jakarta Sans |
| Unsplash | Mock product imagery |

No backend — all data lives in `lib/data.ts`.

---

## Key Decisions

**Design fidelity** — UI faithfully reproduces the LUXE luxury editorial design system: Playfair Display headlines, Plus Jakarta Sans body copy, monochromatic palette, indigo accent (`#5340db`), full light/dark mode.

**State management** — Zustand with `persist` middleware gives zero-boilerplate localStorage persistence for cart and wishlist across page refreshes.

**Cart as a drawer** — Rather than a separate page, the cart slides in from the right, reducing navigation friction and matching the reference UI patterns.

**Image optimisation** — `next/image` with `fill` + `sizes` for automatic responsive lazy-loading.

---

## What I'd Add With More Time

- Stripe payment integration
- NextAuth authentication with real profiles
- Infinite scroll / pagination on collections
- Framer Motion page transitions
- Product reviews and rating submission
- CMS integration (Contentful / Sanity) for content management
- E2E tests with Playwright
- Internationalisation (i18n) for multi-currency support

---

## Project Structure

```
luxe-editorial-ecommerce/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                     # Home
│   ├── collections/page.tsx         # Product grid + filters
│   ├── products/[id]/page.tsx       # Product detail
│   ├── checkout/page.tsx            # Multi-step checkout
│   ├── order-confirmation/page.tsx
│   ├── account/page.tsx             # Profile, Orders, Wishlist
│   └── search/page.tsx
├── components/
│   ├── layout/  (Navbar, Footer, CartDrawer)
│   └── products/ (ProductCard)
└── lib/
    ├── types.ts
    ├── data.ts          # 12 mock products + categories
    └── store/
        ├── cartStore.ts
        └── wishlistStore.ts
```
