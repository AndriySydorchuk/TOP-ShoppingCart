# 🛒 Shopping Cart

A responsive React storefront where users can browse products by category, manage a live cart with quantity controls, and see a running order total — all powered by a real product API.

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

- **React 19** + **Vite** — UI and build tooling
- **React Router** — routing and URL-based filtering
- **CSS Modules** — scoped component styling
- **Lucide React** — icons
- **Vitest** + **React Testing Library** — component testing
- **ESLint** — linting

## Project Structure

```
src/
├── components/   # UI components, each with its own .jsx + .module.css
├── hooks/        # custom hooks (e.g. useCategories)
├── utils/        # routes config, static data, helpers
├── styles/       # shared style modules (typography, shape)
└── tests/        # Vitest + Testing Library test suites
```

Cart state lives in the top-level `App` component and is passed down through route context (`useOutletContext`), so `Header`, `Shop`, and `Cart` all read/update the same cart.

## Technical Notes

- Async data fetching with loading/error states handled via custom hooks
- State lifted to `App` and shared across routed pages via React Router's outlet context
- Reusable, scoped component styling with CSS Modules
- Component tests written with Vitest and React Testing Library

## Getting Started

```bash
git clone https://github.com/AndriySydorchuk/TOP-ShoppingCart.git
cd TOP-ShoppingCart
npm install
npm run dev
```

Other scripts:

```bash
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # run ESLint
npm test          # run the test suite (Vitest)
```

## Acknowledgements

Product data provided by the [Fake Store API](https://fakestoreapi.com/). Built as a project for [The Odin Project](https://www.theodinproject.com/).
