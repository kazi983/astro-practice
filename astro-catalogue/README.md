# Product Catalogue

A minimal product catalogue built with **Astro** and **TypeScript**.

The project focuses on building a clean product browsing experience while practicing object-oriented design, type safety, client-side interactions, and dynamic routing.

## ✨ Features

* Auto-scrolling product carousel
* Pause-on-hover carousel interaction
* Product image overlays
* Product detail pages with dynamic routes
* Price sorting
* Category filtering
* In-stock filtering
* Responsive UI
* Type-safe product data and component props

## 🛠️ Tech Stack

* **Astro** — Web framework and static page generation
* **TypeScript** — Application logic and type safety
* **Tailwind CSS** — Styling
* **Vitest** — Unit testing
* **Prettier** — Code formatting

## 🏗️ Project Structure

```text
.
├── astro.config.mjs
├── package.json
├── package-lock.json
├── public
│   ├── favicon.png
│   └── images
│       ├── charm-bracelet.jpg
│       ├── diamond-ring.jpg
│       ├── gold-bangles.jpg
│       ├── gold-ring.jpg
│       ├── hoop-earrings.jpg
│       ├── luxury-watch.jpg
│       ├── minimalist-watch.jpg
│       ├── pearl-necklace.jpg
│       ├── silver-chain.jpg
│       └── stud-earrings.jpg
├── README.md
├── src
│   ├── components
│   │   ├── ProductCard.astro
│   │   ├── ProductFilter.astro
│   │   └── ProductGrid.astro
│   ├── data
│   │   └── products.json
│   ├── layouts
│   │   └── BaseLayout.astro
│   ├── lib
│   │   ├── carousel.ts
│   │   └── product.ts
│   ├── models
│   │   ├── ProductCatalog.ts
│   │   └── Product.ts
│   ├── pages
│   │   ├── 404.astro
│   │   ├── index.astro
│   │   └── products
│   │       └── [slug].astro
│   ├── styles
│   │   └── global.css
│   └── types
│       └── Product.interface.ts
├── tests
│   ├── ProductCatalog.test.ts
│   └── Product.test.ts
├── tsconfig.json
└── vitest.config.ts

```

### Architecture

* **Models** — Manage product objects and the product catalogue.
* **Types** — Define the structure of raw product data.
* **Components** — Handle the UI components.
* **Lib** — Contains application logic such as carousel behaviour, sorting, and filtering.
* **Pages** — Handle the main page, error page, and dynamic product routes.

## 📦 Data Model

Product data is stored as JSON and represented by the `ProductData` interface.

The `Product` class wraps the raw data and exposes properties and behaviour used by the application.

`ProductCatalog` manages the collection of `Product` objects and provides methods such as:

```ts
getAllProducts()
getProductBySlug()
```

This separates the raw data from the objects used by the application.

## 🔀 Dynamic Routing

Each product has a unique slug, for example:

```text
/products/gold-ring-classic
/products/diamond-engagement-ring
```

Astro's dynamic routing and `getStaticPaths()` are used to generate an individual page for each product at build time.

## 🧩 Client-side Functionality

Product sorting and filtering are handled on the client side.

* **Sorting** — Products are sorted by price and their order in the DOM is updated.
* **Filtering** — Product elements are filtered by category and stock status.

The current dataset is small enough that client-side filtering is sufficient.

## 🧪 Testing

Unit tests are written with **Vitest** for application logic.

The project also uses **Prettier** to keep the code consistently formatted.

## 🚀 Future Improvements

Possible improvements include:

* Category-based routes such as `/products/rings`
* Server-side rendering for more dynamic product data
* Server-side filtering for larger datasets

For the current small, mostly static catalogue, static generation provides a simple and effective architecture while leaving room for future scaling.

## 🔗 Live Demo

[201final-kazi.netlify.app](https://201final-kazi.netlify.app/)
