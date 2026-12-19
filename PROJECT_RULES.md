# PROJECT_RULES.md — Mela

Standing rules for every task in this repository. Read this and `ARCHITECTURE.md` before
changing code. If a request conflicts with these rules, say so instead of silently
breaking them.

---

## 1. What this project is

A marketing and reservation website for Mela, a modern Indian café in the UK.
Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Motion, deployed to Vercel.

## 2. Hard boundaries

1. **No commerce.** No cart, ordering, delivery, checkout, payments, or purchase flows.
   Ever, unless a new specification explicitly approves it.
2. **No invented business information.** Not addresses, phone numbers, emails, hours,
   prices, ratings, reviews, allergen claims, or copy attributed to the business.
   If a fact is unknown, it is `null` in config and the UI renders nothing for it.
   Never publish fake `aggregateRating` or `openingHours` in structured data.
3. **No fabricated photography.** Until real assets are supplied, use the labelled
   brand-tinted placeholders. Do not drop in stock photos or AI-generated "Mela" images
   that could be mistaken for the real café.
4. **No secrets in the client.** Only server-side env vars for anything sensitive.
   `NEXT_PUBLIC_*` is public by definition.
5. **No analytics or tracking without consent.** v1 sets no cookies. If tracking is ever
   added, a consent mechanism ships in the same change.

## 3. Source of truth

| Data                              | Lives in                |
| --------------------------------- | ----------------------- |
| Address, phone, email, hours, socials, tagline, site URL | `src/config/site.ts` |
| Nav links                         | `src/config/navigation.ts` |
| Menu items, descriptions, prices  | `src/data/menu.ts`      |
| Gallery entries                   | `src/data/gallery.ts`   |
| Colours, spacing, type scale      | `src/styles/tokens.css` (`@theme`) |

Nothing from these lists is typed inline into a component. No duplicated constants.

The supplied `Mela Menu 2026 v02_261128_221517.pdf` is the authoritative menu source.
Transcribe it **verbatim** — including apparent typos — and flag discrepancies in
`ARCHITECTURE.md` §13 rather than quietly "fixing" the business's own menu.

## 4. Engineering conventions

1. Understand the architecture before implementing; work phase by phase.
2. Server Components by default. Add `"use client"` only where interactivity demands it,
   and push it to the smallest leaf possible.
3. Strong types. No `any`, no non-null `!` to silence errors, no type assertions to dodge
   real problems. `strict` is on.
4. Prices are integers in pence. Never floats.
5. Money is formatted via `Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" })`.
6. Use design tokens. No raw hex, no arbitrary spacing values (`mt-[13px]`).
7. Keep components small and reusable. Avoid abstractions with a single caller.
8. Do not introduce a library unless it earns its place. The approved list is in
   `ARCHITECTURE.md` §3.
9. Do not change unrelated files in a task.
10. Leave the app buildable after every change.
11. Document assumptions and outstanding decisions in `ARCHITECTURE.md`.
12. Accessibility is not a later phase: semantic HTML, focus-visible states, alt text,
    labelled controls, and `prefers-reduced-motion` are part of writing the component.

## 5. Verification (run after meaningful changes)

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint  (NOT `next lint` — removed in Next 16)
npm run build       # next build
```

Also, for UI work: check the touched routes at 375px, 768px, 1280px, and with keyboard
only. Look for console errors.

## 6. Version facts (verified, do not re-litigate without cause)

- Next.js 16 · React 19 · TypeScript 5 (strict)
- npm: the default registry is an intranet Artifactory that is unreachable off-VPN. If you install from registry.npmjs.org, verify lockfile `integrity` hashes against the public registry. Never commit `strict-ssl=false`.
- Headless Chrome on Windows enforces a ~512px minimum window width, so mobile screenshots below that are cropped, not overflowing.
- Tailwind CSS v4 — CSS-first, **no** `tailwind.config.ts`, **no** `postcss.config.*`.
  Wired via `turbopack.rules` + `@tailwindcss/turbopack` in `next.config.ts`.
- `cacheComponents: true` is on by default in Next 16 scaffolds.
- ESLint 9 flat config in `eslint.config.mjs`.
- `motion` v14 — import from `motion/react`.
- Next 16 typed routes generate `LayoutProps<"/">` / `PageProps`; route params are Promises.

## 7. Phase discipline

Work proceeds through the phases in `ARCHITECTURE.md`. Each phase ends with a passing
build and a git commit. Do not start a phase before the previous one is approved.

Current phase: **5 — Quality & polish** (Phases 1–4 complete).
