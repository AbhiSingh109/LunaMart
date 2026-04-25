# Luna Mart — E-Commerce Frontend App

A visually stunning, dark-mode e-commerce frontend with React (Vite) + Tailwind CSS + Framer Motion, backed by a simple Node/Express API serving static product JSON.

---

## Proposed Architecture

```
LunaMart/
├── client/                  # React (Vite) frontend
│   ├── src/
│   │   ├── assets/          # Static images/icons
│   │   ├── components/      # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ProductSkeleton.jsx
│   │   │   ├── ParticleBackground.jsx
│   │   │   └── CartItem.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Shop.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   └── Cart.jsx
│   │   ├── context/
│   │   │   └── CartContext.jsx  # Cart state management
│   │   ├── hooks/
│   │   │   └── useProducts.js   # Axios fetch + fake delay
│   │   ├── data/
│   │   │   └── products.js      # Fallback static data
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css            # Global styles + theme
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── server/                  # Node/Express backend
│   ├── data/
│   │   └── products.json    # 15 product entries (Unsplash images)
│   ├── routes/
│   │   └── products.js
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## Proposed Changes

### Backend — Node/Express

#### [NEW] server/data/products.json
15 products with Unsplash image URLs, proper categories, descriptions, prices, and ratings.

#### [NEW] server/routes/products.js
- `GET /api/products` — returns all products
- `GET /api/products/:id` — returns single product

#### [NEW] server/server.js
Express app with CORS, JSON middleware, product routes.

---

### Frontend — React (Vite)

#### [NEW] client/src/context/CartContext.jsx
React Context for global cart state (add/remove/quantity/total).

#### [NEW] client/src/hooks/useProducts.js
Custom hook wrapping Axios calls to `localhost:5000/api/products` with fake 800ms delay for skeleton effect.

#### [NEW] client/src/components/Navbar.jsx
- Logo with moon icon
- Nav links (Home, Shop, Cart)
- Cart badge with item count
- Glassmorphism header with scroll effect

#### [NEW] client/src/components/ProductCard.jsx
- Hover scale + neon glow
- Image, title, price, rating stars
- "View Details" CTA button

#### [NEW] client/src/components/ProductSkeleton.jsx
Animated loading skeleton cards using Tailwind `animate-pulse`.

#### [NEW] client/src/components/ParticleBackground.jsx
CSS/canvas animated particle/floating orb background for hero section.

#### [NEW] client/src/components/CartItem.jsx
Individual cart row with quantity controls, remove button, line total.

#### [NEW] client/src/pages/Home.jsx
- Hero: animated heading, tagline, CTA buttons
- Featured products carousel (swiper or custom)
- Categories grid with icons
- Smooth scroll transitions

#### [NEW] client/src/pages/Shop.jsx
- Filter sidebar (categories, price range)
- Responsive product grid
- Skeleton loading state

#### [NEW] client/src/pages/ProductDetail.jsx
- Large image with zoom hover
- Title, price, description, rating
- Quantity selector
- Add to Cart button with ripple animation
- Related products row

#### [NEW] client/src/pages/Cart.jsx
- Cart items list
- Quantity controls (increment/decrement/remove)
- Order summary (subtotal, tax, total)
- Non-functional Checkout button

#### [NEW] client/src/App.jsx
React Router v6 routes, Framer Motion `AnimatePresence` for page transitions, CartContext provider.

---

## Design System

| Token | Value |
|---|---|
| Background | `#0a0a0f` (near-black) |
| Surface | `#13131a` |
| Accent Purple | `#a855f7` |
| Accent Blue | `#3b82f6` |
| Accent Pink | `#ec4899` |
| Neon Glow | `0 0 20px rgba(168,85,247,0.5)` |
| Font | Inter (Google Fonts) |
| Glass | `rgba(255,255,255,0.05)` + `backdrop-blur-md` |

---

## Verification Plan

### Automated
- Start backend: `node server.js` → GET `/api/products` returns 200 with JSON
- Start frontend: `npm run dev` → Vite dev server opens

### Manual
- Home page hero animation renders
- Navigating to Shop shows skeleton → products load
- Clicking product goes to Detail page
- Add to Cart updates badge count
- Cart page shows items with correct totals
- Mobile responsive layout works
