## Goal

A modern, premium men's fashion eCommerce site inspired by the reference — editorial, masculine, minimal-luxury, streetwear-forward. Frontend-only at this stage (no live checkout). Shopify was declined, so cart/wishlist/checkout will be presented as visual UI states with mock data. You can enable Shopify later to make it transactional.

## Design system

Tokens defined in `src/styles.css` (oklch):
- Background: off-white / cream beige
- Foreground: matte black / charcoal
- Accents: olive green, warm sand, neutral brown
- Muted: soft gray, soft shadow gray
- Rounded-2xl/3xl cards, floating soft shadows, subtle gradients, minimal glass
- Typography: Clash Display (headings) + General Sans / Inter (body), loaded from Fontshare/Google
- Motion: subtle fades, image hover zoom, sticky floating navbar

## Routes (TanStack Start file-based)

```
src/routes/
  __root.tsx            (shared Navbar + Footer + Outlet + per-route head)
  index.tsx             Home (hero, categories, new collection, banner, featured, testimonials, lookbook teaser, why, newsletter, social grid)
  shop.tsx              Product grid with filters/sort, category tabs
  product.$slug.tsx     Product detail (gallery, size/color, add-to-cart, reviews)
  lookbook.tsx          Editorial masonry gallery
  sale.tsx              Sale landing
  contact.tsx           Contact page
  cart.tsx              Cart preview page (mock)
```

Each route gets its own `head()` with title, description, og:title, og:description. Leaf routes with hero imagery get `og:image`.

## Components

- `components/layout/Navbar.tsx` — floating, sticky, transparent-on-top; logo, nav links, search/wishlist/cart/profile icons, cart count badge, slide-over cart preview
- `components/layout/Footer.tsx` — editorial footer with columns, newsletter, socials
- `components/layout/MobileBottomNav.tsx` — sticky bottom nav on mobile (home, shop, wishlist, cart, profile)
- `components/home/Hero.tsx` — asymmetric editorial cards ("Summer Arrival of Outfit", 50% OFF, featured male model)
- `components/home/CategoryGrid.tsx` — rounded category cards (Shoes, T-Shirts, Hoodies, Jackets, Watches, Sunglasses, Bags, Accessories)
- `components/home/NewCollection.tsx` — tabbed product grid (All, Shorts, Jackets, Shoes, T-Shirt) with wishlist/quick-view/add-to-cart on hover
- `components/home/TrendingBanner.tsx` — magazine-style promo banner
- `components/home/FeaturedSlider.tsx` — horizontal product slider (embla-carousel)
- `components/home/Testimonials.tsx` — review cards with customer portrait
- `components/home/LookbookTeaser.tsx` — masonry preview linking to /lookbook
- `components/home/WhyChooseUs.tsx` — 6 feature icon cards
- `components/home/Newsletter.tsx` — email subscribe band
- `components/home/SocialGrid.tsx` — Instagram-style grid with hover overlays
- `components/product/ProductCard.tsx` — image, title, price, rating, wishlist heart, hover quick actions, sale/new badges
- `components/product/QuickViewDialog.tsx` — shadcn dialog
- `components/product/Filters.tsx` — category/size/color/price filters for /shop

## Data

`src/data/products.ts` — typed mock catalog (id, slug, name, price, category, sizes, colors, images, rating, badges). All "interactive" state (wishlist, cart) handled in-memory via a small zustand-free React context so UI flows render but don't persist server-side.

## Imagery

Generate ~10–14 premium male fashion images via imagegen (hero models, sneakers, hoodies, sunglasses, lookbook lifestyle shots, category tiles). Use `premium` quality for the hero and lookbook covers; `fast` for category/product tiles. Saved under `src/assets/` and imported as ES6 modules.

## Responsive

- Mobile: stacked hero, swipeable product carousels, sticky bottom nav, floating cart FAB, drawer filters
- Tablet/desktop: 2-col hero asymmetry, 3–4 col grids

## Out of scope (this turn)

- Real checkout / payment processing — Shopify was declined; cart is visual-only
- User auth, persisted wishlist, real reviews
- Admin/product management

If you later want a working store with checkout, inventory, and orders, re-enable Shopify and I'll wire the storefront to it.

## Technical notes

- TanStack Start route files only (no `src/pages/`). Update `__root.tsx` to include Navbar/Footer wrapping `<Outlet />` while keeping `HeadContent`/`Scripts` and the existing QueryClientProvider intact.
- Tokens defined in `:root` + `.dark` blocks in `src/styles.css` using oklch; no hardcoded Tailwind color classes in components.
- Use shadcn `button`, `dialog`, `sheet`, `tabs`, `badge`, `input`, `carousel`, `accordion` (already present).
- Fonts loaded via `<link>` in `__root.tsx` head (Fontshare for Clash Display + General Sans).
