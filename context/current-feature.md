# Current Feature

**Name:** Error and loading states
**Status:** In Progress
**Branch:** `feature/error-loading-states`

## Goals

- Show an error page when the products can't be loaded.
- Show a loading state wherever content comes over the network.

## Acceptance Criteria

- [ ] If the API fails, an error message with a "Try again" button shows, and the button recovers once the API works.
- [ ] A skeleton shows while the products are being fetched.
- [ ] Each product image shows a placeholder while it loads, and a message if it fails.
- [ ] `npm run lint` and `npm run build` pass.

## Notes

- Infinite scroll needs no loading state: it reveals products that are already loaded.
- The browser tab title still says "Create Next App".

## History

<!-- Finished features, newest first: - YYYY-MM-DD – name – short summary -->

- 2026-12-28 – Rich product grid (banner) – Show a full-width banner between product rows. Its type and row are set in `config/richContentSlots.ts`.
- 2026-12-28 – Infinite scroll – Show 8 more products at a time while scrolling, using `IntersectionObserver`. Batch size is set in `utils/productsPerBatch.ts`.
- 2026-12-28 – Category filter – Filter products by category with a dropdown, including an "All" option.
- 2026-12-28 – Header – Show a centered "Product Listing Page" header on every page.
- 2026-12-28 – Product grid – Show all product data in a responsive grid of cards.
- 2026-12-28 – Product titles – Fetch products in a cached, server-only function and show their titles on the home page.
