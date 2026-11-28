# ShopSmart — upgraded Flipkart-inspired storefront

This is a substantially redesigned, responsive shopping demo built from the original static Flipkart clone. It remains dependency-free and runs with Node.js or as a static site.

## Features
- Responsive layouts for desktop, tablet and mobile
- Product catalog across multiple categories and 16 seeded demo products
- Search, category filtering, sorting by price/rating and clear-filter actions
- Product detail modal, add-to-cart, quantity controls and removal
- Wishlist, persistent cart and wishlist via browser localStorage
- INR price formatting, discount calculation, rating/review display and empty states
- Accessible labels, dialog, status toast and live product results
- Lightweight backend API for health, catalog and categories; basic input validation for demo feedback
- No third-party runtime dependencies and no real payment processing

## Run
1. Install Node.js 18+.
2. In this folder run `npm start` (or `node server.js`).
3. Open http://localhost:3000.

## API
- `GET /api/health` — server status
- `GET /api/products` — products; optional `q` and `category` query parameters
- `GET /api/categories` — category list
- `POST /api/feedback` — validates a feedback payload (not stored)

## Notes and limitations
This is a frontend/backend learning project, not a production commerce system. Product content is demo data; the frontend currently renders its embedded catalog for offline resilience. The backend feedback route intentionally does not persist data. Before production, add database persistence, authentication, rate limiting, CSRF protections where applicable, payment-provider integration, logging/monitoring, tests, secrets management and deployment hardening.
