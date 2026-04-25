# 🌙 LunaMart — Shop the Cosmos

A visually stunning dark-mode e-commerce frontend built with **React (Vite) + Tailwind CSS + Framer Motion**, backed by a **Node/Express** API.

![LunaMart](https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=1200&q=80)

---

## ✨ Features

- 🎇 **Particle canvas hero** with animated floating orbs
- 🛍️ **Shop page** with category filters, price slider, search, sort, and mobile sidebar
- 📦 **Product detail** with image zoom, quantity selector, and animated add-to-cart
- 🛒 **Cart** with quantity controls, order summary (tax, shipping), localStorage persistence
- 💫 **Framer Motion** page transitions and stagger animations
- 🌑 **Glassmorphism** navbar with scroll effect and cart badge
- 💀 **Skeleton loading** states
- 📱 **Fully responsive** mobile layout

---

## 🚀 Getting Started

### 1. Start the API Server

```bash
cd server
npm install
node server.js
# → http://localhost:5000
```

### 2. Start the Frontend

```bash
cd client
npm install
npm run dev
# → http://localhost:5173
```

---

## 🗂️ Project Structure

```
LunaMart/
├── client/                  # React (Vite) frontend
│   └── src/
│       ├── components/      # Navbar, Footer, ProductCard, CartItem, Skeletons, Particles
│       ├── pages/           # Home, Shop, ProductDetail, Cart
│       ├── context/         # CartContext (reducer + localStorage)
│       ├── hooks/           # useProducts, useProduct (Axios + fallback)
│       └── data/            # Static product fallback
│
└── server/                  # Node/Express backend
    ├── data/products.json   # 15 cosmic products
    ├── routes/products.js   # GET /api/products, GET /api/products/:id
    └── server.js
```

---

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#0a0a0f` |
| Surface | `#13131a` |
| Accent Purple | `#a855f7` |
| Accent Blue | `#3b82f6` |
| Accent Pink | `#ec4899` |
| Font | Inter (Google Fonts) |

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | All products (supports `?category=`, `?search=`) |
| GET | `/api/products/:id` | Single product |
| GET | `/health` | Health check |

> The frontend gracefully falls back to static data if the API isn't running.
