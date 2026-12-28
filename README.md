# Product Listing Page

A product listing page built with Next.js, TypeScript and Tailwind CSS. Products come from the [Fake Store API](https://fakestoreapi.com).

## Features

- Responsive product grid with 1, 2 or 4 columns
- Category filter
- Infinite scroll
- Full-width banner between product rows, set up in a config file
- Loading and error states

## Run it locally

You need:

- [Git](https://git-scm.com)
- [Node.js](https://nodejs.org) 20.19+, 22.13+ or 24+ (check yours with `node -v`)
- An internet connection, because the products come from an online API

There are no API keys or environment variables to set up.

```bash
git clone https://github.com/AlexMSMF/PLP_Exercise.git
cd PLP_Exercise
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Check that it works

1. The first products show, each with an image, category, title, description, price and rating.
2. Scrolling down shows more products until all 20 are on the page.
3. A banner shows between the product rows.
4. Choosing a category shows only its products, and **All** brings back every product.
5. Making the window narrower changes the grid from 4 columns to 2, then 1.

Then stop the dev server with `Ctrl+C` and check the code and the production build:

```bash
npm run lint
npm run build
npm run start
```

`npm run start` serves the production build at [http://localhost:3000](http://localhost:3000).

## Change the settings

| To change                                          | Edit                          |
| -------------------------------------------------- | ----------------------------- |
| How many products load at a time                   | `utils/productsPerBatch.ts`   |
| The banner's text, or the row it shows after       | `config/richContentSlots.ts`  |

## Project structure

| Folder        | What it holds                                   |
| ------------- | ----------------------------------------------- |
| `app/`        | The page, layout, error page and global styles  |
| `components/` | React components, one per file                  |
| `config/`     | What shows between the product rows             |
| `lib/`        | The Fake Store API call                         |
| `types/`      | Shared TypeScript types                         |
| `utils/`      | Small helper functions and constants            |

## Troubleshooting

- **`npm run build` fails with "Failed to fetch products":** the build loads the products from the API. Check your connection and that <https://fakestoreapi.com/products> opens, then try again.
- **Port 3000 is already in use:** run `npm run dev -- -p 3001` and open <http://localhost:3001>.
