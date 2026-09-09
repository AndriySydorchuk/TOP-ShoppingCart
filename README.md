# 🛒 Shopping Cart

A responsive React + TypeScript storefront where users can browse products by category, manage a live cart with quantity controls, and see a running order total — all powered by a real product API.

Built as part of [The Odin Project](https://www.theodinproject.com/) curriculum.

**[Live Demo](https://top-shopping-cart18.netlify.app/)**

## Screenshots

**Home**
![Home page](./screenshots/home.png)

**Shop**
![Shop page](./screenshots/shop.png)

**Cart**
![Cart page](./screenshots/cart.png)

## Features

- Browse products fetched live from the [Fake Store API](https://fakestoreapi.com/)
- Filter products by category (Electronics, Jewelery, Men's/Women's Clothing) via URL search params
- Add items to cart, adjust quantities, and remove items
- Cart summary with item count and totals
- Client-side routing (Home / Shop / Cart) with React Router, including a custom 404/error page
- Responsive layout with dedicated mobile/desktop content variants
- Empty-cart state handling

## Tech Stack

- **React 19** + **TypeScript** + **Vite** — UI and build tooling
- **React Router** — routing and URL-based filtering
- **CSS Modules** — scoped component styling
- **Lucide React** — icons
- **Vitest** + **React Testing Library** — component testing
- **ESLint** — linting

## Project Structure

```
src/
├── components/
│   ├── common/     # shared UI — Header, Footer, QuantityCounter
│   ├── layout/      # app shell — App, Root, ErrorPage
│   ├── home/        # home page — Home, HomeHero, Categories, Benefits
│   ├── shop/        # shop page — Shop, ShopCard, ShopFilter, ShopHero, ShopProducts
│   └── cart/        # cart page — Cart, CartCard, CartContent, CartSummary, EmptyCart
├── hooks/           # custom hooks (e.g. useCategories)
├── types/           # shared TypeScript types and interfaces
├── utils/           # routes config, static data, helpers
├── styles/          # shared style modules (typography, shape)
└── tests/           # Vitest + Testing Library test suites
```

Each component lives in its own folder with a co-located `.tsx` and `.module.css` (and `.test.tsx` where applicable), grouped by domain rather than kept in one flat folder.

Cart state lives in the top-level `App` component and is passed down through route context (`useOutletContext`), so `Header`, `Shop`, and `Cart` all read/update the same cart.

## Technical Notes

- Fully migrated from JavaScript to TypeScript — shared types (`Product`, `Cart`, `CartProduct`, `Benefit`, `CategoryKey`) are centralised in `src/types`
- Fetching and handling async data (loading/error states) with custom hooks
- Lifting state up and sharing it across routed pages via React Router's outlet context
- Building reusable, styled components with CSS Modules
- Writing component tests with Vitest and React Testing Library
- `tsc --noEmit` used for type-checking without emitting build output

## Getting Started

Clone the repo and install dependencies:

```bash
git clone https://github.com/AndriySydorchuk/TOP-ShoppingCart.git
cd TOP-ShoppingCart
npm install
```

Run the dev server:

```bash
npm run dev
```

Other scripts:

```bash
npm run build       # production build
npm run preview     # preview the production build
npm run lint         # run ESLint
npm run type-check  # run TypeScript compiler checks
npm test             # run the test suite (Vitest)
```

## Acknowledgements

Product data provided by the [Fake Store API](https://fakestoreapi.com/). Built as a project for [The Odin Project](https://www.theodinproject.com/) curriculum.
