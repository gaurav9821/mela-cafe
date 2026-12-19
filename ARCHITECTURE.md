# Mela — Architecture

**Modern Indian Café & Kitchen, United Kingdom**

Status: Phase 0 (Discovery & Architecture) — awaiting approval before Phase 1.

---

## 1. Project overview

Mela is a marketing and reservation website for a modern Indian café. It presents the
brand, the menu, the space, and the people; it routes visitors to a table reservation.

It is explicitly **not** an e-commerce application. There is no cart, ordering, delivery,
checkout, or payment flow anywhere in this codebase, and none should be added without a
new, approved specification.

### Scope of the first release

| In scope                                   | Out of scope                         |
| ------------------------------------------ | ------------------------------------ |
| Home, Menu, About, Gallery, Contact        | Online ordering / delivery           |
| Digital menu from real menu data           | Cart, checkout, payments             |
| Provider-independent reservation handoff   | User accounts                         |
| Local SEO + structured data                | Custom reservation backend           |
| Accessibility, performance, privacy        | CMS (deferred, see §12)              |

### Repository state at start of Phase 0

- Empty directory — no `package.json`, no git repository.
- One supplied asset: `Mela Menu 2026 v02_261128_221517.pdf` (the real 2026 menu).

This means the project is a greenfield build, not a retrofit. There are no legacy
constraints, but also no existing conventions to inherit — the conventions are set in
Phase 1 and documented in `PROJECT_RULES.md`.

---

## 2. System architecture

```
                    ┌──────────────────────────┐
                    │      Browser (client)     │
                    │  mobile · tablet · desktop│
                    └────────────┬─────────────┘
                                 │ HTTPS
                    ┌────────────▼─────────────┐
                    │  Next.js 16 App Router   │
                    │  on Vercel               │
                    │                          │
                    │  Server Components (default)
                    │  Client Components (islands)│
                    └───┬───────────┬──────────┘
                        │           │
        ┌───────────────▼──┐   ┌────▼─────────────────┐
        │  Content layer    │   │  Reservation layer   │
        │  (build-time TS)  │   │  (adapter)           │
        │                   │   │                      │
        │  config/site.ts   │   │  lib/reservations/   │
        │  config/navigation│   │    index.ts (resolve)│
        │  data/menu.ts     │   │    providers/*.ts    │
        │  data/gallery.ts  │   │    types.ts          │
        └───────────────────┘   └────┬─────────────────┘
                                     │
                            ┌────────▼─────────┐
                            │ External booking  │
                            │ provider (TBD)    │
                            │ OpenTable /       │
                            │ ResDiary /        │
                            │ SevenRooms        │
                            └───────────────────┘
```

**Why no database or custom API in v1:** every requirement is either static content
(menu, story, gallery, contact details) or a redirect to a third-party booking system.
A database would add operational cost, an auth surface, and a migration path for zero
user-visible benefit. The content layer is deliberately shaped like a CMS payload
(`id`, `slug`, ordering, nullable fields) so a CMS can be swapped in later without
touching presentation components.

---

## 3. Technology decisions

Versions confirmed against the npm registry on 2026-12-19.

| Concern     | Choice                          | Version  | Reason                                              |
| ----------- | ------------------------------- | -------- | --------------------------------------------------- |
| Framework   | Next.js App Router              | 16.4.5   | Server Components, metadata API, native Vercel      |
| UI runtime  | React                           | 19.3.1   | Ships with Next 16                                  |
| Language    | TypeScript (strict)             | 5.x      | Type safety on content and adapter contracts        |
| Styling     | Tailwind CSS v4                 | 4.3.5    | CSS-first tokens, no config file, tiny output       |
| Animation   | `motion`                        | 14.10.1  | Declarative, tree-shakeable, `useReducedMotion`     |
| Icons       | `lucide-react`                  | 1.57.0   | Consistent stroke icons                             |
| Fonts       | `next/font/google`              | —        | Self-hosted, zero layout shift                      |
| Images      | `next/image`                    | —        | AVIF/WebP, responsive `sizes`, lazy by default      |
| Forms       | React Hook Form + Zod           | —        | Deferred — see §9                                   |
| Testing     | Vitest + Testing Library        | —        | Lightweight, fast, no browser needed for unit tests |
| Lint        | ESLint (`next/core-web-vitals`) | —        | Catches a11y and perf regressions                   |
| Hosting     | Vercel                          | —        | Native Next.js, preview deployments                 |

### 3.1 Conflicts and deviations from the specification

These are the places where the spec as written does not match the current versions.
Items 1–5 were verified by scaffolding a throwaway Next 16 app and inspecting the
generated files, not assumed from documentation.

1. **Tailwind v4 has no `tailwind.config.ts`, and Next 16 wires it through Turbopack.**
   Verified: the generated project has **no** `postcss.config.*` and **no** Tailwind
   config file. Instead `next.config.ts` contains:

   ```ts
   turbopack: {
     rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
   }
   ```

   with `@tailwindcss/turbopack` as the dev dependency, and `globals.css` starting with
   `@import "tailwindcss";`. Tokens are declared in CSS via `@theme`, not in JS.
   **Proposal:** keep `src/styles/tokens.css` as the single token source, imported from
   `globals.css` — the spec's intent (no raw hex values in components) survives, and it
   stays idiomatic for v4.

2. **`cacheComponents: true` is now a scaffold default.** Next 16 turns on Cache
   Components (the successor to PPR/dynamicIO). For Mela this is ideal — every route is
   static content — but it means dynamic data must be explicitly opted in with
   `"use cache"` later. No action in v1; noted so it is not a surprise if a CMS arrives.

3. **`motion` imports are `motion/react`, not `framer-motion`.** Motion v14 publishes
   from the `motion` package. Every animation component imports
   `{ motion, useReducedMotion }` from `motion/react` and is marked `"use client"`.

4. **ESLint 9 flat config.** `eslint.config.mjs` composes
   `eslint-config-next/core-web-vitals` + `/typescript`, and the `lint` script is plain
   `eslint` (Next 16 removed `next lint`). Any instruction to run `next lint` is stale.

5. **Typed routes are on.** Next 16 generates global `LayoutProps<"/">` / `PageProps`
   helpers, and `params`/`searchParams` are Promises. Relevant only if the menu filter
   becomes URL-driven; otherwise it stays client-side state (see §6.2).

6. **Fonts must be chosen, not assumed.** The spec asks for "elegant serif headings" but
   does not name a typeface. This is a brand decision, not an engineering one — see the
   open questions. My default proposal is **Fraunces** (display serif, warm, editorial)
   with **Inter** (body). Both are open-licence and available via `next/font/google`.

7. **Forms have no destination.** The spec lists React Hook Form + Zod, but there is no
   contact-form requirement and no approved email/CRM service. Shipping a form that
   silently discards submissions is worse than not shipping one.
   **Proposal:** v1 Contact page uses `tel:` and `mailto:` links. Add React Hook Form +
   Zod only when a submission endpoint is approved.

---

## 4. Folder structure

Feature-oriented, with a shared `ui` layer. Directories are created as the phase that
needs them arrives — no speculative empty folders.

```
mela-cafe-website/
├─ public/
│  └─ images/
│     ├─ hero/            # supplied photography, once available
│     ├─ food/
│     ├─ sweets/
│     ├─ drinks/
│     ├─ interior/
│     ├─ gallery/
│     └─ placeholder/     # brand-tinted SVG placeholders
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx           # <html>, fonts, Header/Footer, metadata base
│  │  ├─ page.tsx             # Home
│  │  ├─ globals.css          # @import "tailwindcss" + base layer
│  │  ├─ not-found.tsx
│  │  ├─ error.tsx
│  │  ├─ sitemap.ts
│  │  ├─ robots.ts
│  │  ├─ menu/page.tsx
│  │  ├─ about/page.tsx
│  │  ├─ gallery/page.tsx
│  │  ├─ reservations/page.tsx
│  │  ├─ contact/page.tsx
│  │  └─ privacy/page.tsx
│  ├─ components/
│  │  ├─ layout/          Header, Footer, Navigation, MobileNavigation
│  │  ├─ home/            HeroSection, FeaturedCategories, PopularItems,
│  │  │                   StorySection, GalleryPreview, ReservationCTA,
│  │  │                   LocationSection
│  │  ├─ menu/            MenuCategoryFilter, MenuList, MenuItem, AllergenKey
│  │  ├─ gallery/         GalleryGrid, GalleryLightbox
│  │  ├─ reservations/    ReservationSection, ReservationFallback
│  │  ├─ ui/              Button, Container, SectionHeading, Eyebrow,
│  │  │                   ImageWithFallback, Tag
│  │  └─ motion/          Reveal, StaggerGroup, ReducedMotionProvider
│  ├─ config/
│  │  ├─ site.ts          # single source of business truth
│  │  └─ navigation.ts
│  ├─ data/
│  │  ├─ menu.ts          # transcribed from the supplied 2026 PDF
│  │  └─ gallery.ts
│  ├─ lib/
│  │  ├─ format.ts        # price + opening-hours formatting
│  │  ├─ seo.ts           # metadata + JSON-LD builders
│  │  ├─ cn.ts            # class merge helper
│  │  └─ reservations/
│  │     ├─ types.ts
│  │     ├─ index.ts      # resolveReservationProvider()
│  │     └─ providers/
│  │        ├─ none.ts
│  │        ├─ opentable.ts
│  │        ├─ resdiary.ts
│  │        └─ sevenrooms.ts
│  ├─ styles/
│  │  └─ tokens.css       # @theme — the only place colour/spacing literals live
│  └─ types/
│     ├─ menu.ts
│     ├─ gallery.ts
│     ├─ restaurant.ts
│     └─ reservation.ts
├─ ARCHITECTURE.md
├─ PROJECT_RULES.md
├─ .env.example
└─ (Next.js / TS / ESLint config files)
```

Naming deviations from the spec, and why:

- `components/animations/` → `components/motion/`, because three generic wrappers
  (`Reveal`, `StaggerGroup`) cover every animation requirement in §9 of the spec. A
  `FadeIn`/`Reveal`/`StaggerContainer` trio is redundant abstraction.
- `ReservationProvider.tsx` is dropped. A React component named `ReservationProvider`
  that is not a React context provider is confusing; the provider abstraction lives in
  `lib/reservations/` where it is testable without React.

---

## 5. Component responsibilities

### Layout
| Component           | Responsibility                                                            |
| ------------------- | ------------------------------------------------------------------------- |
| `Header`            | Server component. Renders logo + `Navigation` + reserve CTA. Sticky shell. |
| `Navigation`        | Desktop link list, active-route styling, skip-link target.                 |
| `MobileNavigation`  | `"use client"`. Drawer: focus trap, `Esc` to close, `aria-expanded`, scroll lock. |
| `Footer`            | Address, hours, socials, legal links — all read from `config/site.ts`.      |

### UI primitives
| Component            | Responsibility                                                      |
| -------------------- | ------------------------------------------------------------------- |
| `Button`             | Polymorphic `<button>` / `<a>` / `next/link`, 3 variants, focus ring. |
| `Container`          | Max-width + responsive horizontal padding. Single spacing source.    |
| `SectionHeading`     | Eyebrow + `<h2>` + optional intro, correct heading order enforced.    |
| `ImageWithFallback`  | `next/image` wrapper with placeholder treatment and required `alt`.   |
| `Tag`                | Dietary/allergen pills (Vegan, Wheat, Dairy, Nuts, Mustard, Soya).    |

### Menu
| Component            | Responsibility                                                       |
| -------------------- | -------------------------------------------------------------------- |
| `MenuCategoryFilter` | `"use client"`. Category tabs; `aria-pressed`, keyboard arrow nav.     |
| `MenuList`           | Server component. Renders all categories with `id` anchors.            |
| `MenuItem`           | Name, description, price, tags. Semantic `<li>` + `<dl>` for price.     |
| `AllergenKey`        | The supplied allergen legend, rendered verbatim.                       |

### Reservations
| Component              | Responsibility                                                     |
| ---------------------- | ------------------------------------------------------------------ |
| `ReservationSection`   | Server component. Asks the adapter what to render.                  |
| `ReservationFallback`  | Honest "call to book" panel with `tel:` link. No fake confirmations. |

### Motion wrappers
All are `"use client"`, thin, and return plain children when
`prefers-reduced-motion: reduce` is set. No animation gates content visibility — content
is always in the DOM and painted; only transform/opacity are animated.

---

## 6. Data flow

### 6.1 Content layer → presentation

```
config/site.ts ──┬─→ layout.tsx (metadataBase, locale)
                 ├─→ Header / Footer
                 ├─→ contact/page.tsx
                 ├─→ lib/seo.ts → JSON-LD (Restaurant)
                 └─→ sitemap.ts

data/menu.ts ────┬─→ menu/page.tsx (full menu)
                 └─→ home/PopularItems.tsx (curated subset by id)

data/gallery.ts ─┬─→ gallery/page.tsx
                 └─→ home/GalleryPreview.tsx (first N)
```

Rules:
- `config/site.ts` is the **only** source of address, phone, email, hours, socials, and
  the tagline. Nothing is typed inline into a component.
- `data/menu.ts` is the **only** source of item names, descriptions, and prices.
- Unknown business facts are `null`, not empty strings and not invented values. Components
  render nothing for a `null` field, and `lib/seo.ts` omits the corresponding JSON-LD
  property rather than emitting a placeholder.

### 6.2 Menu data shape

Derived from the supplied PDF, which is the authoritative source.

```ts
type PricePence = number;               // 750 = £7.50 — never a float

type Allergen = "wheat" | "dairy" | "nuts" | "mustard" | "soya";

interface MenuItem {
  id: string;                           // stable slug, e.g. "mela-samosa"
  name: string;
  description: string | null;           // null where the PDF gives none
  pricePence: PricePence;
  allergens: Allergen[];
  veganOption: boolean;                 // PDF "(V)" marker
  isHighlight?: boolean;                // curated homepage picks
}

interface MenuCategory {
  id: string;                           // "starters" | "mains" | ...
  name: string;
  note: string | null;                  // e.g. the chaat/yoghurt caveat
  items: MenuItem[];
}
```

Prices are stored in pence as integers and formatted with
`Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" })`. This avoids
floating-point rounding and makes the currency a config value, not a literal.

### 6.3 Menu categories found in the supplied PDF

`Starters` · `Mains` · `Sides & Extras` · `Desserts` · `Drinks` · `Kids Menu`

The PDF also states, for every item: **all items are vegetarian**, may contain traces of
nuts and soya, and the allergen key is `W` wheat, `D` dairy, `N` nuts, `M` mustard,
`S` soya, with `(V)` marking a vegan option. That legend is reproduced verbatim in the UI
rather than paraphrased.

---

## 7. Reservation integration design

The booking provider is not chosen. The UI must not care.

### 7.1 Contract

```ts
// src/lib/reservations/types.ts
export type ReservationMode = "embed" | "link" | "unavailable";

export interface ReservationProvider {
  readonly id: "opentable" | "resdiary" | "sevenrooms" | "none";
  readonly displayName: string;

  /** How the reservation UI should present this provider. */
  mode(): ReservationMode;

  /** Absolute URL for an "open in new tab" handoff. */
  bookingUrl(): string | null;

  /** Embeddable widget URL, if the provider supports one. */
  embedUrl(): string | null;
}
```

### 7.2 Resolution

`resolveReservationProvider()` reads `RESERVATION_PROVIDER` plus the matching provider
env vars and returns the configured provider, or the `none` provider if anything is
missing. It is called on the server inside `ReservationSection`, so no provider
configuration or URL is ever shipped to the browser unless it is meant to be public.

### 7.3 Rendering states

| `mode()`      | UI                                                                 |
| ------------- | ------------------------------------------------------------------ |
| `embed`       | Responsive `iframe` with a `<noscript>`-safe "open in new tab" link |
| `link`        | Branded CTA button to the provider, `rel="noopener noreferrer"`     |
| `unavailable` | `ReservationFallback`: call-to-book panel with the real phone number |

`unavailable` is the default and is what ships in Phase 4 unless a provider is approved.
It is a legitimate state, not an error state — the café can still take bookings by phone.

**Non-goals:** no booking records, no availability logic, no confirmation emails, no
personal data stored by Mela. If a provider is later chosen, the adapter changes; the
page does not.

---

## 8. Design system

### 8.1 Tokens

Declared once in `src/styles/tokens.css` under `@theme`.

| Token            | Value     | Role                              |
| ---------------- | --------- | --------------------------------- |
| `--color-forest` | `#18382E` | Primary surface / dark sections   |
| `--color-cream`  | `#F5F0E7` | Page background                   |
| `--color-gold`   | `#C5A46D` | Accents, rules, hover underlines  |
| `--color-charcoal` | `#242424` | Body text                       |
| `--color-white`  | `#FFFFFF` | Cards on cream                    |

Contrast note to verify in Phase 5: gold `#C5A46D` on cream `#F5F0E7` is roughly 1.9:1
and **must not** be used for body text or small labels. Gold is for decorative rules and
large display accents only; text on gold is charcoal, not white.

Typography scale, spacing scale, radii, and shadows are also tokens — no arbitrary
`text-[17px]` or `mt-[13px]` in components.

### 8.2 Responsive strategy

Mobile-first. Breakpoints follow Tailwind defaults (`sm` 640, `md` 768, `lg` 1024,
`xl` 1280). Large-desktop behaviour is handled by `Container` max-width plus increased
section padding, not by new breakpoints.

---

## 9. Security, privacy and compliance

- **Secrets:** only server-side env vars. Anything prefixed `NEXT_PUBLIC_` is public by
  definition and is restricted to non-sensitive values (e.g. a public booking URL).
- **`.env.example`** lists every variable with a comment; `.env*` is gitignored except
  the example.
- **No personal data:** v1 collects nothing. No contact form, no analytics, no tracking
  pixels. This makes UK GDPR data-minimisation trivially satisfied.
- **Privacy page:** states plainly what is and is not collected, and that reservations are
  handled by a third party (named, once selected).
- **Cookies:** no cookies are set in v1, so no consent banner is required. If analytics
  is ever added, a consent mechanism must be added in the same change — noted in
  `PROJECT_RULES.md` so it cannot be forgotten.
- **Third-party embeds:** an embedded booking widget is a third-party processor. When one
  is added, it should be click-to-load (not loaded on page view) so no third-party
  cookies are set before the visitor opts in.
- **No invented facts in structured data.** JSON-LD is built from `config/site.ts` and
  omits any `null` field. No fake `aggregateRating`, no fake `openingHours`.

---

## 10. SEO architecture

| Concern          | Implementation                                                   |
| ---------------- | ---------------------------------------------------------------- |
| Titles/descriptions | `export const metadata` per route, templated from `site.ts`   |
| Canonical        | `metadataBase` + per-route `alternates.canonical`                |
| Open Graph       | Shared builder in `lib/seo.ts`; per-route title/description/image |
| Sitemap          | `app/sitemap.ts`, routes derived from `config/navigation.ts`     |
| robots           | `app/robots.ts`                                                  |
| Structured data  | `Restaurant` JSON-LD in root layout, `Menu` JSON-LD on `/menu`   |
| Local SEO        | `address`, `geo`, `telephone`, `openingHoursSpecification` — only when known |

`openingHoursSpecification` and `geo` are the fields most often fabricated on restaurant
sites. Both stay absent until real values are supplied.

---

## 11. Testing and quality gates

Every phase ends with a working production build. The gate is:

1. `tsc --noEmit` — no type errors.
2. `eslint` — clean (`next/core-web-vitals`).
3. `next build` — succeeds.
4. Manual check of the routes touched by the phase.

Added in Phase 5: Vitest + Testing Library for `lib/format.ts`, the reservation adapter
resolution logic, and `MenuItem` rendering. Playwright is deferred until there is a real
deployment URL worth testing against.

Explicit checks before launch: no broken routes, no broken images, no console errors, no
placeholder business facts left unmarked, no dead CTAs, no ordering/payment code.

---

## 12. Deployment architecture

- Single Vercel project, connected to the git repository.
- All routes are statically rendered at build time (content is build-time TypeScript), so
  the site is served from Vercel's edge CDN with no server compute per request.
- Preview deployment per pull request; production on `main`.
- Environment variables configured per environment in Vercel, mirrored in `.env.example`.
- Domain: pending (see open questions).
- `NEXT_PUBLIC_SITE_URL` drives `metadataBase` and canonical URLs, so preview
  deployments do not emit production canonicals incorrectly.

### Future evolution (not built now)

A CMS (Sanity or Payload) would replace `data/*.ts` with fetched content. The types in
`src/types/` already describe the shape, so components would not change. This is only
worth doing when staff need to edit the menu without a deploy.

---

## 13. Open questions — required before the relevant phase

Blocking Phase 1 (foundation):

1. **Logo / brand assets** — is there a logo file, or should the wordmark be set in type?
2. **Typeface** — is there a brand font, or do we adopt Playfair Display + Inter + Baloo Paaji 2?
3. **Public site URL / domain** — for `metadataBase` and canonicals. A placeholder is
   acceptable for now.

Blocking Phase 3 (content pages):

4. **Postal address** — the supplied PDF only gives a phone number (`01753 965505`, a
   Slough-area code). The address cannot be inferred.
5. **Opening hours** — per day, including closed days.
6. **Email address** and **social profiles** (Instagram, Facebook, …).
7. **Photography** — food, drinks, sweets, interior, exterior. Until supplied, pages use
   clearly labelled brand-tinted placeholders.
8. **About / story copy** — real text, or approved to write new copy in the Mela voice?

Blocking Phase 4 (reservations):

9. **Booking provider** — OpenTable, ResDiary, SevenRooms, phone-only, or undecided?
   Default is phone-only (`unavailable` mode), which is honest and shippable.

Content items to confirm from the supplied menu:

10. A few PDF entries look like source typos — e.g. `paparī chaat` carries the same
    description as `dahī vadā chaat` ("fried lentil dumplings in yoghurt"), which does not
    describe papdi chaat. These are transcribed **verbatim** and flagged, not silently
    corrected.
11. Some prices extract with irregular spacing (`£6. 50`). Transcribed as `£6.50`; worth
    a human pass over the rendered menu before launch.

---

## 14. Design & content decisions (visual refresh)

- **Brand from the real shopfront.** The sign reads "ਮੇਲਾ melā — panjabi vegetarian". `siteConfig.nativeName` and `siteConfig.brandSubtitle` drive the `Wordmark` (header, footer, mobile drawer) and metadata.
- **Fonts.** Playfair Display (headings), Inter (body), Baloo Paaji 2 (Gurmukhi + festive display). Fraunces was dropped: it mis-positions macrons on ā/ī/ū, which appear in most dish names.
- **Mela decor kit** (`src/components/decor/`): `Bunting`, `Mandala`, `PhulkariBand` (phulkari-style diamond motifs), `PageBanner`. Every inner page uses `PageBanner`, so the theme is applied in one place.
- **Colour tokens.** Saffron `#B8520B` and rose `#C2364F` were deepened from the original values so white text passes WCAG AA (4.94:1 and 5.34:1). Saffron is 4.35:1 on cream, so small text on cream uses rose instead.
- **Reservations.** Until a provider is configured, `/reservations` shows a planner (guests, day, Lunch/Afternoon/Evening) that ends in a call-to-book. It does not send or store anything, and it uses sessions instead of exact times because opening hours are unknown. Setting `RESERVATION_PROVIDER=sevenrooms` with a booking/embed URL swaps in the provider's own widget.
- **Gallery.** Curated in `src/data/gallery.ts` (32 of the 85 photos, with duplicates removed). Photos showing identifiable guests (e.g. mela-46, 54, 57, 59–66, 73) are deliberately **not published** until the client confirms consent under UK GDPR.
- **Story copy** in `siteConfig.story` is a draft based on the menu and the meaning of "melā". It needs client sign-off.
- **JSON-LD.** A `Restaurant` schema is rendered from `siteConfig`. Unknown fields (address, hours, email) are omitted, never invented.

### Additional open questions
12. Consent to publish photos showing customers and staff.
13. Approval of the draft story copy.
14. Opening hours (needed before the reservation planner can offer exact times).
