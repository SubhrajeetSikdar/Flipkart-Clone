# 🛍️ ShopSmart — Upgraded Flipkart-Inspired Storefront

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Dependencies](https://img.shields.io/badge/Dependencies-Zero-brightgreen)](#)
[![License](https://img.shields.io/badge/License-MIT-blue)](package.json)

A responsive, zero-dependency e-commerce storefront demo redesigned from a classic static Flipkart clone. Built with semantic HTML5, modular CSS3, vanilla ES6+ JavaScript, and a lightweight built-in `http` Node.js server—capable of running either via Node.js or as a standalone static site.

---

## 📌 Table of Contents

- [Features](#-features)
- [System Architecture & User Flows](#-system-architecture--user-flows)
- [Quick Start](#-quick-start)
- [REST API Reference](#-rest-api-reference)
- [Project Structure](#-project-structure)
- [Notes & Production Limitations](#-notes--production-limitations)

---

## ✨ Features

- **Responsive Multi-Device UI:** Fluid CSS Grid and Flexbox layouts with dedicated breakpoints for desktop (`>1000px`), tablet (`≤1000px`), mobile (`≤700px`), and compact screens (`≤400px`).
- **Curated Multi-Category Catalog:** 16 seeded demo products spanning `Electronics`, `Fashion`, `Home`, `Sports`, `Appliances`, `Books`, and `Lifestyle`.
- **Live Search, Filtering & Sorting:** Real-time keyword search, category pills, wishlist-only filtering, one-click filter reset, and sorting by `Featured`, `Price: Low to High`, `Price: High to Low`, and `Top Rated`.
- **Interactive Product Modal & Slide-Over Drawers:** Native `<dialog>` quick-view modal with product details, alongside slide-over drawers for the shopping cart (quantity increment/decrement, item removal, live subtotal) and saved wishlist.
- **Persistent Client State:** Cart items and wishlist IDs persist across browser reloads using `localStorage`.
- **Indian Localization & Pricing:** Formats prices in `INR` (`₹`) via `Intl.NumberFormat('en-IN')` and dynamically computes percentage discounts against original prices.
- **Accessibility & UX Polish:** Semantic landmarks, ARIA labels, `aria-live="polite"` catalog updates, empty-state messaging, and non-intrusive status toasts.
- **Zero-Dependency Node.js Server:** Built purely on Node's native `http`, `fs`, and `path` modules with path-traversal protection, static asset MIME handling, and JSON API endpoints.

---

## 🔄 System Architecture & User Flows

### 1. Client-Server & Static Architecture

```mermaid
flowchart LR
    Browser["Browser Client<br/>(index.html + js/app.js)"]
    LS[("Browser localStorage<br/>(Cart & Wishlist)")]
    Server["Node.js HTTP Server<br/>(server.js :3000)"]
    Static["Static Assets<br/>(HTML, CSS, JS, PNG)"]
    Data[("Catalog Data<br/>(data/products.json)")]

    Browser <-->|"Read / Persist State"| LS
    Browser -->|"GET / & Assets"| Server
    Browser -->|"GET /api/* & POST /api/feedback"| Server
    Server -->|"Serve Files + Path Guard"| Static
    Server -->|"Query & Filter Catalog"| Data
```

### 2. Storefront Interaction & State Flow

```mermaid
flowchart TD
    Init["Page Load -> render()"] --> State["Read Cart & Wishlist from localStorage"]
    State --> Filter["Apply Category, Search Query & Wishlist Filter"]
    Filter --> Sort["Sort Results (Featured / Price / Rating)"]
    Sort --> DOM["Render Product Grid, Badges & Counters"]

    DOM --> Action{"User Action"}
    Action -->|"Search / Category / Sort"| Filter
    Action -->|"Quick View (↗)"| Modal["Open Product <dialog>"]
    Action -->|"Add to Cart / Qty +/-"| Cart["Update Cart & Save to localStorage"]
    Action -->|"Toggle Heart (♡/♥)"| Wish["Update Wishlist & Save to localStorage"]

    Cart --> Toast["Show Toast & Refresh Drawer"]
    Wish --> Toast
```

---

## 🚀 Quick Start

### Option 1: Run with Node.js (Recommended)
1. Ensure **Node.js 18+** is installed.
2. Start the server from the project root:
   ```bash
   npm start
   # or: node server.js
   ```
3. Open **http://localhost:3000** in your browser.
4. *(Optional)* Run syntax checks on the server and client scripts:
   ```bash
   npm run check
   ```

### Option 2: Run as a Static Site
Because `js/app.js` embeds the product catalog for offline resilience, you can also open `index.html` directly in any modern browser or serve the folder with any static file server.

---

## 🔌 REST API Reference

When running via `node server.js`, the backend exposes the following endpoints:

| Method | Endpoint | Query / Body | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | — | Returns service health status and ISO timestamp |
| `GET` | `/api/products` | `?q=<term>&category=<name>` | Returns filtered product list from `data/products.json` |
| `GET` | `/api/categories` | — | Returns distinct product category names |
| `POST` | `/api/feedback` | `{"message": "..."}` | Validates feedback payload (`min 3 chars`, returns `202 Accepted`; not persisted) |

---

## 📁 Project Structure

```text
Flipkart-Clone-main/
├── index.html             # Semantic storefront markup, drawers, and product <dialog>
├── server.js              # Dependency-free Node.js HTTP server & JSON API
├── package.json           # Project metadata and npm scripts (start, check)
├── logo.png               # Brand asset
├── css/
│   ├── style.css          # Core design tokens, layout, cards, drawers & modal styles
│   ├── responsive.css     # Tablet & mobile media queries (1000px, 700px, 400px)
│   └── utils.css          # Utility helper classes
├── js/
│   └── app.js             # Catalog state, search/filter/sort, cart/wishlist & DOM rendering
├── data/
│   └── products.json      # Seeded 16-item product dataset served by the API
├── style.css              # Legacy v1 stylesheet preserved for reference
├── responsive.css         # Legacy v1 responsive stylesheet
├── utils.css              # Legacy v1 utility stylesheet
└── README.md              # Project documentation
```

---

## ⚠️ Notes & Production Limitations

- **Demo Scope:** This is an educational full-stack project, not a production e-commerce platform. Checkout and payments are simulated UI actions.
- **Offline Resilience:** `js/app.js` currently renders from its embedded product catalog so the storefront works seamlessly even when opened without a running server, while `server.js` serves `data/products.json` over `/api/products`.
- **Stateless Feedback:** `POST /api/feedback` validates JSON input and payload length (`>= 3` characters) without writing to disk or a database.
- **Before Production:** Add database persistence, user authentication, rate limiting, CSRF protection, real payment gateway integration, structured logging/monitoring, automated tests, and deployment hardening[cite: 1].
