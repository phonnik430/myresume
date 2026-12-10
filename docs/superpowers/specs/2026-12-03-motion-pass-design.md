# Motion pass — design

**Date:** 2026-12-03
**Size:** small change

## Intent
Site is static after the load-in `rise`. Add motion on scroll, pointer, route
change, and counters, keeping the glass/purple aesthetic and WCAG compliance.

## Goals
- Scroll reveal for sections/cards
- Skill bars fill when scrolled into view
- Cursor tilt on glass cards + blob parallax
- Page transition on route change
- Staggered list reveals
- Animated stat counters
- Slow background gradient shift

## Non-goals
- No new dependencies
- No layout or content change
- No jank

## Anti-goals
- Motion that ignores `prefers-reduced-motion`
- Hijacked/none scroll
- Anything that blocks interaction

## Approaches
- **A** — scroll reveal + micro-interactions only
- **B** — A + cursor tilt/parallax
- **C (picked)** — full pass: A + B + route transitions + counters + gradient shift

## How
- New `src/components/Motion.tsx` — one `"use client"` island:
  - IntersectionObserver reveal via `[data-reveal]`
  - pointer tilt via `[data-tilt]`
  - counters via `[data-count]`
  - route fade via `usePathname`
- `globals.css`: keyframes for reveal/tilt/counter/shift + reduced-motion block
- Markup: add `data-reveal` / `data-tilt` attrs in `page.tsx` and the four
  route pages (`coding`, `music`, `gaming`, `learning`). No structural change.
- `Skill` bar fill animates width on reveal.

## Builder's call
Thresholds, durations, stagger values.