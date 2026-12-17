## Project rules
- All menu, executive-menu, promo, review and venue data lives in the typed file `src/data/almaMenu.ts`; components never hard-code prices or copy from it. Why: the owner edits prices in one place.
- Cash prices are derived with `cashPrice()` from the list price, never stored. Why: one discount rate to change.
- Format prices with `formatPrice()`, not `toLocaleString`. Why: server and browser locales differ and cause hydration mismatches.
- Site sections are components in `src/components/`, composed in `src/routes/index.tsx`; the active menu category is the `categoria` search param. Why: single landing page with shareable menu tabs.
- Framer Motion animations use only transform/opacity and check `useReducedMotion()`. Why: mobile performance and accessibility.
