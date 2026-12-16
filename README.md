# Goods — Product Explorer

A responsive product discovery app built with React, Vite, and the DummyJSON API.

## Features
- Responsive navbar with live search input
- Product listing with image, title, price, category, discount, and rating
- Dynamic category filtering (including All products)
- Debounced title search (400ms) with a reusable custom hook
- API loading and error states
- Fetch cancellation with AbortController during component cleanup
- `useMemo` to avoid recalculating filtered products unless dependencies change
- Responsive layout and reduced-motion support

## Tech Stack
- React 18
- Vite
- JavaScript
- CSS
- DummyJSON Products API

## Getting Started

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production Build

```bash
npm run build
npm run preview
```

## API
- Products: https://dummyjson.com/products?limit=100
- Categories: https://dummyjson.com/products/category-list

## React Optimization
The product filtering is wrapped in `useMemo`. This prevents the filtered array from being recalculated on unrelated renders; it recalculates only when products, selected category, or debounced search text changes.

## Project Structure

```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── ProductCard.jsx
│   └── CategoryFilter.jsx
├── hooks/
│   └── useDebounce.js
├── pages/
│   └── Home.jsx
├── App.jsx
├── main.jsx
└── index.css
```
