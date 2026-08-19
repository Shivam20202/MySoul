# MySoul School — Premium Spiritual Platform

A luxury, production-ready React application for Vedic astrology consultations, courses, reports, and a spiritual store. Built with React, Vite, Tailwind CSS v4, Framer Motion, Lucide React, and Swiper.

## Installation

```bash
npm install
```

## Running Locally

```bash
npm run dev
```

The dev server starts automatically. Open the URL shown in your terminal.

## Production Build

```bash
npm run build
npm run preview
```

## Folder Structure

```
src/
├── App.jsx                    # Router + lazy-loaded detail pages
├── main.jsx                   # Entry point
├── index.css                  # Tailwind v4 theme + design tokens
├── layout/
│   └── Layout.jsx             # Navbar + Outlet + Footer wrapper
├── pages/
│   ├── Home.jsx               # Composes all homepage sections
│   ├── ProductDetail.jsx      # /store/:slug placeholder
│   └── BlogDetail.jsx         # /blog/:slug placeholder
├── components/
│   ├── Hero/                   # Hero carousel (existing)
│   ├── Navbar/                 # Sticky premium navbar (existing)
│   ├── Services/              # Filterable service cards
│   ├── FreeKundli/             # Kundli calculator form
│   ├── Courses/               # Course cards grid
│   ├── Banner/                # Promotional banner
│   ├── Store/                 # Store preview + ProductCard
│   ├── Creator/               # "Make Them Remember You" section
│   ├── Videos/                # YouTube video grid + VideoCard
│   ├── Stats/                 # Animated counter statistics
│   ├── Testimonials/          # Swiper Coverflow 3D carousel
│   ├── Blogs/                 # Blog cards grid + BlogCard
│   └── Footer/                # Premium footer + newsletter
├── data/                       # Mock data arrays (products, videos, blogs, stats, testimonials)
├── services/                   # Async service layer (mock data → future API)
└── assets/                     # Logo, images
```

## Environment Variables

No environment variables are required for the current mock-data setup. When integrating real APIs, add them to `.env`:

```
VITE_API_BASE_URL=...
VITE_YOUTUBE_API_KEY=...
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

## Design System

| Token | Value |
|-------|-------|
| Primary | `#AA5605` |
| Dark | `#8D4503` |
| Orange | `#D7691B` |
| Gold | `#C98A3D` |
| Background | `#F9F3E9` / `#EDE0CE` |
| Headings | Playfair Display |
| Body | Poppins |

All tokens are defined as CSS custom properties in `src/index.css` under the `@theme` block (Tailwind v4 convention).

## Future API Integration

Each data source has a dedicated service file in `src/services/`. Services return async mock data with simulated latency. To integrate a real backend, replace the mock logic inside the service file — components do not need to change.

### Store Integration

- **Service:** `src/services/products.service.js`
- **Data:** `src/data/products.js`
- Replace `getAllProducts()`, `getProductBySlug()`, `getProductsByCategory()` with fetch calls to your e-commerce API.
- `ProductDetail.jsx` already calls `getProductBySlug(slug)` — no component changes needed.

### Blog Integration

- **Service:** `src/services/blogs.service.js`
- **Data:** `src/data/blogs.js`
- Replace mock functions with CMS API calls (WordPress, Contentful, Sanity, etc.).
- `BlogDetail.jsx` calls `getBlogBySlug(slug)` — ready for dynamic content.

### YouTube API Integration

- **Service:** `src/services/videos.service.js`
- **Data:** `src/data/videos.js`
- Replace mock with YouTube Data API v3 calls (`/search` endpoint).
- Each video already has `youtubeId`, `thumbnail`, `duration`, `category`.
- Video cards open YouTube in a new tab — no embed needed.

### Contact Form Integration

- The Free Kundli form in `src/components/FreeKundli/FreeKundli.jsx` currently simulates submission with a timeout.
- Replace the `setTimeout` in `handleSubmit` with a Supabase insert or API call.

### Newsletter Integration

- The footer newsletter form in `src/components/Footer/Footer.jsx` simulates subscription.
- Replace the `setTimeout` in `handleSubscribe` with a Supabase insert or email service API call (Mailchimp, ConvertKit, etc.).

## Architecture Decisions

- **Service layer pattern:** All data fetching goes through `src/services/*.service.js`. Components import services, not data files directly, so swapping mock data for real APIs is isolated to service files.
- **Lazy loading:** `ProductDetail` and `BlogDetail` pages are lazy-loaded with `React.lazy` and `Suspense` to keep the initial bundle small.
- **Image optimization:** All images use `loading="lazy"` for deferred loading.
- **Reusable components:** `ProductCard`, `VideoCard`, `BlogCard`, `TestimonialCard`, `Counter` are all reusable and accept props.
- **Data-driven rendering:** All card grids use `.map()` over data arrays — no hardcoded repeated JSX.
- **Accessibility:** Semantic HTML, ARIA labels, keyboard navigation (testimonials carousel supports arrow keys), proper alt text, focus-visible outlines.

## Future Improvements

- Real Supabase backend for products, blogs, testimonials, and newsletter
- YouTube Data API integration for live video fetching
- Full store listing page with pagination and filters
- Search functionality across courses, blogs, and products
- User authentication for course enrollment and report access
- Payment integration (Stripe/Razorpay) for paid courses and products
- Blog CMS integration with rich text editor
- Multi-language support (Hindi, Tamil, Telugu)
- PWA support for offline access to courses
- SEO optimization with react-helmet-async for dynamic meta tags
- Image CDN for optimized product and blog images
