# Dev Log

## 2026-12-03

- Removed `app/components/navigation/*` (MainNav, MobileMenu, Navigation,
  types) and `app/components/TopNav.tsx`: none of them were imported
  anywhere, and their content (a generic "LOGO", example.com contact
  details, a Programs/About/Resources menu) didn't match the actual
  site, so they were leftover scaffolding rather than a real
  alternative implementation.
- Fixed the mobile nav: the hamburger button in `layout.tsx` rendered
  an icon but had no `onClick`, so it did nothing on a touch device -
  there was no way to reach SAT Prep/IELTS/Universities/Community/Login
  from the header once the desktop menu was hidden below the `md`
  breakpoint. Added `app/components/MobileNav.tsx`, a small client
  component that toggles a dropdown panel with the same links, and
  extracted `app/nav-links.ts` so the desktop and mobile menus share
  one list instead of the links being typed out twice. Covered with a
  test for open/close and per-link-click-closes behavior.

### Ideas for next time

- The footer's "Quick Links"/"Community" lists overlap with the header
  links but use different label text (e.g. "SAT Prep" vs. "SAT
  Preparation"), so they weren't folded into `nav-links.ts` - worth
  deciding on one canonical label set if the footer copy doesn't need
  to stay distinct.
- `app/page.tsx` still hardcodes all marketing copy (pricing, FAQ,
  testimonials) inline; pulling that into typed data objects would
  make it easier to update without touching JSX.
- No tests yet cover `app/layout.tsx` itself (header/footer links,
  desktop nav rendering) - only the extracted `MobileNav` component is
  tested directly.

## 2026-11-29

- Fixed the homepage dark mode toggle: `tailwind.config.ts` had no
  `darkMode` setting, so Tailwind used the "media" (OS-preference)
  strategy and ignored the `dark` class the sun/moon button toggles on
  `<html>`. Every `dark:` utility in `app/page.tsx` was effectively
  unreachable through the UI. Added `darkMode: "class"` plus a
  regression test on the config.
- Fixed a divide-by-zero in the scroll progress bar: on a page short
  enough to need no scrolling, `scrollHeight - innerHeight` is 0, so
  `scrollY / totalScroll` is `NaN`. The resulting `width: NaN%` is
  invalid CSS and gets silently dropped by the DOM, leaving the bar
  with no width at all. Added a guard and a test that fails without it.
- Added a GitHub Actions workflow (`.github/workflows/ci.yml`) that
  runs `npm ci`, lint, tests, and the production build for `frontend/`
  on push/PR to `main` — the project previously had no CI.

### Ideas for next time

- The `app/components/navigation/*` and `app/components/TopNav.tsx`
  components are not imported anywhere (layout.tsx builds its own
  inline header/footer) — likely safe to delete, or worth wiring up if
  they're meant to replace the inline markup.
- `app/layout.tsx` and `app/page.tsx` hardcode a lot of marketing copy
  and nav links inline; extracting shared nav/footer data would reduce
  duplication between them.
- No tests cover the dark-mode toggle's actual DOM effect (class
  presence on `<html>`) or the mobile menu button's behavior - both are
  currently just static markup with no handlers wired up.
