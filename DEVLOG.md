# Dev Log

## 2026-12-17

- Built `/sat` as the first real page behind the nav/footer/CTA links that
  have pointed at placeholder routes since the 2026-12-07 entry: a hero,
  a curriculum breakdown (Reading & Writing / Math / Practice Tests), a
  "what's included" list, and an SAT-specific FAQ, with both CTAs routed
  to the shared `/signup` route. Content lives in `app/sat/sat-content.ts`
  (same data-not-JSX pattern as `home-content.ts`), with `sat-page.test.tsx`
  covering the hero, each curriculum/FAQ entry, and the CTA hrefs. Picked
  `/sat` specifically since it's first in `nav-links.ts` and the homepage's
  Programs section already links to it.
- Fixed the demo video modal not managing focus: opening it left focus on
  whatever had it before (often nowhere useful), and closing it - via
  Close, Escape, or the backdrop - didn't return focus anywhere, so a
  keyboard user lost their place on the page. Now focus moves into the
  dialog on open and back to the "Watch Demo" button on close.
  While wiring up the "return focus to the trigger" ref, found the actual
  reason it initially didn't work in tests: `FloatingButton` and
  `ScrollProgressBar` were defined *inside* `Home`'s render body, so React
  saw a new component type on every re-render (including every scroll
  event) and remounted that whole subtree each time - silently dropping
  any ref or DOM state attached to it. Hoisted both to module scope as
  the actual fix; the focus-return behavior only works because of this.
- Did not implement full Tab-key focus trapping for the modal - it
  currently holds exactly one focusable control (Close), so there's
  nothing to usefully trap yet, and a generic trap is hard to verify with
  a real regression test in jsdom (which doesn't model native Tab focus
  movement). Worth adding once the modal holds more than one control.

### Ideas for next time

- Real pages still only exist for `/` and `/sat`; `/ielts`, `/universities`,
  `/community`, `/signup`, `/login`, etc. are still placeholder routes -
  `/sat` can serve as the template (hero, content sections, shared FAQ
  pattern, CTA to `/signup`) for building the next one.
- The footer's "Quick Links" labels still read differently from the
  header's `nav-links.ts` labels, as called out in the 2026-12-14 entry -
  still unresolved, still worth a deliberate call either way.
- Revisit the demo modal's focus trap once it holds more than a single
  control (e.g. a real embedded video player with its own controls) -
  Tab/Shift+Tab should cycle within the dialog instead of escaping to
  content behind it.

## 2026-12-14

- Fixed a class of link bugs flagged in the 2026-12-09 entry: the homepage
  Programs cards linked to `/sat-prep`, `/ielts-prep`, `/admissions`, while
  the header/footer already used `/sat`, `/ielts`, `/universities` for the
  same topics, and the hero/final CTA linked to `/register` while the
  pricing cards linked to `/signup` - two different placeholder routes per
  destination, so only one of each pair would ever end up a real page.
  Pointed the Programs hrefs at the canonical `nav-links.ts` routes and
  unified the signup CTAs on `/signup`, with regression tests in
  `home-content.test.ts` and `page.test.tsx` asserting they stay in sync.
- Fixed the "Watch Demo" modal only closing via its own Close button -
  Escape and clicking the backdrop (the usual ways users expect to dismiss
  a modal) did nothing. Added both, with the inner panel stopping
  propagation so a click inside it doesn't also close it, and gave the
  panel `role="dialog"` for accessibility and testability.
- Added `app/not-found.tsx`: previously every broken link on the site (all
  of them, currently - see the 2026-12-07 entry) fell through to Next's
  generic built-in 404 with no styling and no way back to the site. Now
  renders inside the shared header/footer with a link back to the
  homepage, replacing `out/404.html`'s default content.

### Ideas for next time

- Real pages still don't exist for any nav/footer/CTA route (`/sat`,
  `/ielts`, `/universities`, `/community`, `/signup`, `/login`, etc.) -
  worth picking one and building a real page end to end as the next
  milestone, now that at least the placeholder links agree with each
  other.
- The footer's "Quick Links" labels ("SAT Preparation", "IELTS Training",
  "University Guide") still read differently from the header's
  `nav-links.ts` labels ("SAT Prep", "IELTS", "Universities") even though
  both now point at the same routes - left alone since the footer's more
  descriptive phrasing may be intentional, but worth a deliberate call
  either way rather than accidental drift.
- The demo video modal still has no focus trap and doesn't return focus to
  the "Watch Demo" button on close - low-risk for a placeholder video, but
  worth fixing before it holds real content.

## 2026-12-09

- Extracted the homepage's hardcoded marketing copy into typed data in
  `app/home-content.ts` (`programs`, `pricingPlans`, `testimonials`,
  `faqs`), and changed `app/page.tsx` to `.map()` over it instead of
  repeating near-identical JSX per card - this was the biggest
  remaining cleanup flagged in the 2026-12-07 entry below. The three
  pricing cards also shared one SVG checkmark icon (`CheckIcon`)
  instead of the same markup inlined nine times, and a `highlighted`
  flag on the Premium plan now drives the one visual difference
  between cards (filled vs. outline border/button) instead of that
  being hand-duplicated per card. No rendered output changed - verified
  with the existing `page.test.tsx`/`page-basepath.test.tsx` (which
  assert on rendered link hrefs/text and still pass unmodified) plus a
  `npm run build`. Added `home-content.test.ts` to guard the data
  itself (non-empty sections, every plan has a positive price and at
  least one feature, exactly one plan highlighted) since nothing else
  would catch a bad edit there until the page silently rendered wrong.

### Ideas for next time

- The footer's "Quick Links"/"Community" labels still don't match the
  header's `nav-links.ts` labels (e.g. "SAT Prep" vs. "SAT
  Preparation"); worth deciding on one canonical label set if the
  footer copy doesn't need to stay distinct.
- Every nav/footer/CTA link on the site (`/sat`, `/ielts-prep`,
  `/signup`, `/community/events`, etc.) points to a route that doesn't
  exist yet - fine for a WIP single-page site, but worth tracking
  which of these need real pages next, and in what order.
- No CI job runs `npm run build` with `NODE_ENV=production` specifically,
  which is the one thing that would have caught the basePath bug
  mentioned below without reading the generated HTML by hand - worth
  checking whether the existing `ci.yml` build step already sets that
  (Next defaults `build` to production mode, so it likely does, but
  it's worth confirming explicitly rather than assuming).

## 2026-12-07

- Found and fixed a basePath bug affecting every internal link outside the
  header: `next.config.ts` sets `basePath`/`assetPrefix` to
  `/nextjs-website` for production builds (the site deploys to GitHub Pages
  under that subpath), and only `next/link`'s `<Link>` applies that prefix
  automatically - a hand-written `<a href="/...">` never gets it. The
  header already used `<Link>`, but the footer (`app/layout.tsx`) and the
  entire homepage (`app/page.tsx`: hero CTA, Programs "Learn More" links,
  all three pricing "Get Started" buttons, final CTA) used raw `<a>` tags,
  so effectively every call-to-action and footer link 404s once deployed.
  Switched them all to `<Link>` (left the in-page `#features` hash anchor
  as a plain `<a>`, since it has no path for basePath to apply to) and
  verified against a real `npm run build` that `out/index.html` now
  contains the `/nextjs-website/...`-prefixed hrefs.
- Added regression tests for the above: `layout-basepath.test.tsx` and
  `page-basepath.test.tsx` set `__NEXT_ROUTER_BASEPATH` (the env var
  `next/link` reads for the prefix, read once at first import) before
  rendering, and assert the links pick it up; both fail against the old
  `<a>` markup. Also added `layout.test.tsx`, since `app/layout.tsx` itself
  (header/footer links, child content) had no direct test coverage at all.
- Added the dark-mode toggle button's missing `aria-label` (it rendered as
  an icon-only, unlabeled button) and a test asserting the actual DOM
  effect - the `dark` class appearing on `<html>` after a click and coming
  back off after a second click - which was still an open gap from the
  2026-11-29 entry below.

### Ideas for next time

- `app/page.tsx` still hardcodes all marketing copy (pricing, FAQ,
  testimonials, stats) inline; pulling that into typed data objects would
  make it easier to update without touching JSX - still the biggest
  remaining cleanup in that file.
- The footer's "Quick Links"/"Community" labels still don't match the
  header's `nav-links.ts` labels (e.g. "SAT Prep" vs. "SAT Preparation");
  worth deciding on one canonical label set if the footer copy doesn't
  need to stay distinct.
- No CI job runs `npm run build` with `NODE_ENV=production` specifically,
  which is the one thing that would have caught the basePath bug above
  without reading the generated HTML by hand - worth checking whether the
  existing `ci.yml` build step already sets that (Next defaults `build` to
  production mode, so it likely does, but it's worth confirming explicitly
  rather than assuming).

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
