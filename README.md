# Verdane — Landing Page

A production-ready React + Tailwind CSS landing page for Verdane, a smart
WiFi irrigation valve. Built as small, single-purpose components with all
copy, prices, and reviews centralized in one data file.

## Stack

- **React 18** + **Vite 5** (fast dev server, optimized static build)
- **Tailwind CSS 3** (brand tokens — colors/fonts/shadows — defined in `tailwind.config.js`)
- Zero UI-kit dependencies — every section is a plain component you can read top to bottom

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build and preview the production build locally:

```bash
npm run build
npm run preview
```

The build output goes to `dist/`.

## Project structure

```
src/
  data/
    content.js         # ALL copy, prices, testimonials, FAQ, nav links.
                        # Edit this file to change what the page says.
  components/
    ui/
      Button.jsx        # Shared CTA button (primary / outline / gold variants)
      Eyebrow.jsx        # Small mono-spaced label above headings
      SectionHeading.jsx # Eyebrow + <h2> pairing, left or centered
      Logo.jsx           # "VERDANE" wordmark, reads brand.name from content.js
      Reveal.jsx         # Scroll-reveal wrapper (fade/slide-in), respects
                         # prefers-reduced-motion
      StarRating.jsx     # Row of SVG star icons for rating displays
    icons/
      Icons.jsx          # Shared inline SVG icon set + <Icon name="..."/> lookup
    UtilityBar.jsx        # Top trust-bullet strip
    Navbar.jsx            # Sticky nav with mobile menu
    Hero.jsx              # Hero copy + animated device/schedule visual card
    TrustBadges.jsx        # Warranty/returns/weatherproof row shown in the hero
    Problem.jsx            # "Every garden dies the same way" 3-card grid
    HowItWorks.jsx          # Connect / Schedule / Grow, 3-step process
    Benefits.jsx            # Dark section, 6 benefit cards
    BeforeAfter.jsx          # Two-column comparison list
    Stats.jsx                # 4-stat strip
    Testimonials.jsx          # Review cards + rating summary
    Offer.jsx                 # 3-tier pricing cards
    Guarantee.jsx              # Seal graphic + guarantee copy
    FAQ.jsx                     # Accordion (single-open, animated height)
    Shipping.jsx                 # 4-icon shipping info strip
    FinalCTA.jsx                  # Closing CTA with stock progress bar
    Footer.jsx
    StickyAddToCart.jsx            # Fixed bottom bar, shown once hero CTAs scroll out of view
  App.jsx                          # Composes every section in order
  main.jsx                         # React root
  index.css                        # Tailwind directives + shared component classes (.wrap, .section, .eyebrow)
public/
  favicon.svg                       # Brand mark favicon
vercel.json                         # Vercel build/output config
```

## Customizing

- **Copy, prices, reviews, FAQ:** edit `src/data/content.js` only — no need
  to touch any component.
- **Colors / fonts:** edit the `theme.extend` block in `tailwind.config.js`.
  The palette (`pine`, `ivory`, `stone`, `brass`, `moss`, `ink`, `line`) and
  font families (`font-display`, `font-sans`, `font-mono`) are used
  throughout every component — change them once and the whole site updates.
- **Adding/reordering sections:** add or remove a line in `src/App.jsx`.
- **New icon:** add an SVG component to `src/components/icons/Icons.jsx` and
  register it in the `ICONS` map at the bottom of that file so it's
  available via `<Icon name="..." />`.

## Deploying to Vercel

**Option A — Vercel dashboard (no CLI needed)**

1. Push this project to a GitHub, GitLab, or Bitbucket repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel will auto-detect it as a Vite project (build command
   `npm run build`, output directory `dist`) — this is also pinned
   explicitly in `vercel.json`, so the defaults will be correct either way.
4. Click **Deploy**. You'll get a live URL (`your-project.vercel.app`) in
   under a minute. Every subsequent push to your main branch redeploys
   automatically; pushes to other branches get their own preview URL.

**Option B — Vercel CLI**

```bash
npm i -g vercel
vercel          # first run: link/create the project, deploys a preview
vercel --prod   # promote to your production domain
```

**Custom domain:** in the Vercel dashboard, open the project → **Settings
→ Domains** → add your domain and follow the DNS instructions shown there.

## Connecting Stripe Checkout

The plan buttons in `src/components/Offer.jsx` and the sticky add-to-cart
button currently link to `#offer`/`#`. The simplest way to take real
payments with no backend code is **Stripe Payment Links**:

1. In the [Stripe Dashboard](https://dashboard.stripe.com/payment-links),
   create one Payment Link per plan (Single Valve, Dual-Zone Bundle,
   Complete Garden Kit), matching the prices in `content.js`.
2. Copy each generated link (it looks like `https://buy.stripe.com/xxxxxxxx`).
3. In `src/data/content.js`, add a `href` field with that link to each
   object in `offers.plans`, then pass it through in `Offer.jsx`'s
   `<Button href="#">` (currently hardcoded to `#`). Do the same for
   `stickyAddToCart.cta.href`.
4. Set the **success URL** in each Payment Link's settings to your deployed
   domain (e.g. `https://your-project.vercel.app/?success=true`) so
   customers land back on your site after paying.

This requires no server, no API keys in your codebase, and no extra
dependency — Stripe hosts the entire checkout page.

**If you outgrow Payment Links** (e.g. you need dynamic carts, coupons
applied in code, or webhooks for order fulfillment), the next step up is
a Stripe Checkout Session created from a small serverless function:

1. `npm install stripe` and add a Vercel serverless function at
   `api/create-checkout-session.js` that calls
   `stripe.checkout.sessions.create({ ... })` using a **secret key** stored
   as a Vercel environment variable (`STRIPE_SECRET_KEY` — never commit
   this key or expose it client-side).
2. In the Vercel dashboard, go to **Settings → Environment Variables** and
   add `STRIPE_SECRET_KEY` with your key from the Stripe Dashboard.
3. Update the plan buttons to `fetch('/api/create-checkout-session', ...)`
   and redirect to the returned Checkout URL.

Full reference: [Stripe Checkout docs](https://docs.stripe.com/checkout/quickstart).

## Notes

- All interactivity (mobile nav toggle, FAQ accordion, sticky add-to-cart
  reveal, scroll reveals in the hero) is done with plain React state/hooks —
  no extra libraries.
- The design is responsive down to small mobile widths, uses Tailwind's
  `focus-visible` styles for keyboard accessibility, and respects
  `prefers-reduced-motion` globally (animations collapse to instant for
  users who request reduced motion).
- Pricing, stock counts, and review counts are placeholder marketing copy —
  swap them for real data in `content.js` before shipping.
