# Dev Log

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
