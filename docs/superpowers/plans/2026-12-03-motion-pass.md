# Motion Pass Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add scroll reveal, cursor tilt/parallax, route transitions, staggered list reveals, animated stat counters, and a slow gradient shift to the resume site without new dependencies.

**Architecture:** One `"use client"` island (`Motion.tsx`) mounted in the root layout runs four DOM-driven effects (IntersectionObserver reveal, pointer tilt, counters, route fade) against `data-*` attributes. Styling lives in `globals.css`. Route pages and `page.tsx` only gain attributes — no structural change.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind v4, TypeScript. No new deps.

**Spec:** `docs/superpowers/specs/2026-12-03-motion-pass-design.md`

## Global Constraints

- No new dependencies.
- No layout or content change; attributes only.
- Must respect `prefers-reduced-motion: reduce` (existing block in `globals.css` disables all animation).
- `Skill` bar fill animates width on reveal.
- Stats values are strings (`"5+"`, `"1+"`, `"20+"`, `"4"`) — counter parses numeric prefix + suffix.

## Review Focus

- **Reduced motion:** with `prefers-reduced-motion: reduce`, no reveal/tilt/counter/fade runs; content is fully visible. Test in Task 1.
- **No-JS / SSR:** content is visible before hydration (reveal must not leave opacity:0 by default). Test in Task 1.
- **Counter parse:** `"5+"` → counts 0→5 with `+` suffix; `"4"` → 0→4 no suffix. Test in Task 3.
- **Route fade does not block clicks:** overlay is `pointer-events-none`. Test in Task 4.
- **Tilt resets on leave:** transform returns to none on pointerleave. Test in Task 2.

---

### Task 1: Motion island + CSS keyframes + reduced-motion/no-JS safety

**Files:**
- Create: `src/components/Motion.tsx`
- Modify: `src/app/globals.css` (append keyframes + `.reveal` defaults inside existing `@theme`/after it)
- Modify: `src/app/layout.tsx:47` (mount `<Motion />` inside `ThemeProvider`)

**Interfaces:**
- Produces: default export `Motion()` — no props, renders `null`, runs effects on mount.

- [ ] **Step 1: Add CSS keyframes and reveal defaults to `globals.css`**

Append after the existing `@theme` block (keep the existing `rise/drift/glow/bar`):
- `@keyframes reveal { from { opacity:0; transform: translateY(28px) scale(.98); filter: blur(6px);} to { opacity:1; transform:none; filter:blur(0);} }`
- `@keyframes fillbar { from { width:0 } }` (used via inline style var)
- `@keyframes routefade { from { opacity:0 } to { opacity:1 } }`
- `@keyframes shift { 0%,100%{ background-position:0% 0% } 50%{ background-position:100% 100% } }`
- `.reveal { opacity:1 }` default (visible without JS); `.reveal[data-armed="true"] { opacity:0 }` set only after JS confirms observer support; `.reveal.is-in { animation: reveal .7s cubic-bezier(.16,1,.3,1) both }`.
- `.route-fade { animation: routefade .45s ease both }`.
- Extend the existing `@media (prefers-reduced-motion: reduce)` block: add `.reveal[data-armed="true"]{opacity:1}` and `.route-fade{animation:none}`.

- [ ] **Step 2: Create `src/components/Motion.tsx`**

`"use client"`. `useEffect` on mount:
- If `matchMedia('(prefers-reduced-motion: reduce)').matches` → return (no arming).
- If no `IntersectionObserver` → return (content stays visible).
- Select `[data-reveal]`; set `data-armed="true"`; observe; on intersect add `is-in`, unobserve. Threshold 0.15, rootMargin `0px 0px -10% 0px`.
- Select `[data-count]` children handled in Task 3 (leave a `// Task 3` marker).
- Pointer tilt + route fade in Tasks 2/4.
- Return `null`.

- [ ] **Step 3: Mount in `layout.tsx`**

Inside `<ThemeProvider>`, before `{children}`: add `<Motion />`. Import it.

- [ ] **Step 4: Verify build**

Run: `npm run build`
Expected: success, no type errors.

- [ ] **Step 5: Manual check reduced-motion + no-JS**

Run dev server, emulate reduced motion → all content visible, no reveal. Disable JS → content visible (`.reveal` default opacity:1).
Expected: content readable in both.

- [ ] **Step 6: Commit**

```bash
git add src/components/Motion.tsx src/app/globals.css src/app/layout.tsx
git commit -m "feat: motion island, reveal CSS, reduced-motion safety"
```

---

### Task 2: Cursor tilt + blob parallax

**Files:**
- Modify: `src/components/Motion.tsx` (pointer effect)
- Modify: `src/app/globals.css` (`.tilt` transition)

**Interfaces:**
- Consumes: `[data-tilt]` attributes (added to cards in Task 5).
- Produces: pointermove listener writing `--rx/--ry` CSS vars; `.tilt` class uses them.

- [ ] **Step 1: Add `.tilt` CSS**

`.tilt { transform: perspective(900px) rotateX(var(--rx,0)) rotateY(var(--ry,0)); transition: transform .15s ease; transform-style: preserve-3d; }` and `.tilt.is-reset { transform:none }`. Add `.tilt` to reduced-motion disable list.

- [ ] **Step 2: Extend pointer effect in `Motion.tsx`**

On mount (after reduced-motion guard), for each `[data-tilt]`: pointermove → compute rotateX/rotateY from element rect (max ±6deg), set `--rx/--ry`; pointerleave → remove vars, add `is-reset`, remove on next frame. Also parallax: on pointermove over `main`, translate `[data-parallax]` blobs by up to 20px via `--px/--py`.
Expected: cards tilt toward cursor, reset on leave.

- [ ] **Step 3: Verify build + manual**

Run: `npm run build`. Hover a `[data-tilt]` card (add one temporarily to `page.tsx` stats card) → tilts; leave → resets.
Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add src/components/Motion.tsx src/app/globals.css
git commit -m "feat: cursor tilt and blob parallax"
```

---

### Task 3: Animated stat counters

**Files:**
- Modify: `src/components/Motion.tsx` (counter effect)
- Modify: `src/app/page.tsx:119` (wrap stat value in `[data-count]`)

**Interfaces:**
- Consumes: `[data-count]` element with `data-value="5+"` (raw string).
- Produces: rAF count-up over 1.2s ease-out; parses leading integer + trailing non-digit suffix.

- [ ] **Step 1: Write failing test for parser**

Create `src/components/__tests__/parseCount.test.ts`:
```ts
import { parseCount } from "../Motion";
test("parses prefix number and suffix", () => {
  expect(parseCount("5+")).toEqual({ n: 5, suffix: "+" });
  expect(parseCount("20+")).toEqual({ n: 20, suffix: "+" });
  expect(parseCount("4")).toEqual({ n: 4, suffix: "" });
});
```
Run: `npx jest src/components/__tests__/parseCount.test.ts` (or `node --test` if no jest) — Expected: FAIL (not exported).

- [ ] **Step 2: Export `parseCount` from `Motion.tsx`**

`export function parseCount(s: string): { n: number; suffix: string }` — match `/^(\d+)(.*)$/`.

- [ ] **Step 3: Run test → PASS**

- [ ] **Step 4: Counter effect in `Motion.tsx`**

For each `[data-count]`: on first `is-in` (reuse observer from Task 1 via a shared callback or a second observer), rAF 0→n over 1200ms ease-out, set `textContent = Math.round(v) + suffix`. Skip if reduced-motion (leave final value).

- [ ] **Step 5: Wire `page.tsx`**

Change `<dd ...>{stat.value}</dd>` to `<dd ... data-count data-value={stat.value}>{stat.value}</dd>`.

- [ ] **Step 6: Verify**

Run build + test. Load `/` → stats count up on scroll into view.
Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add src/components/Motion.tsx src/components/__tests__/parseCount.test.ts src/app/page.tsx
git commit -m "feat: animated stat counters"
```

---

### Task 4: Route transition fade

**Files:**
- Modify: `src/components/Motion.tsx` (route fade via `usePathname`)

**Interfaces:**
- Consumes: `usePathname` from `next/navigation`.
- Produces: adds `.route-fade` to `<main>`/root on pathname change; overlay is `pointer-events-none`.

- [ ] **Step 1: Route fade effect**

In `Motion.tsx`, `const p = usePathname()`; `useEffect` on `[p]`: find `main` (or `[data-route-root]`), remove/re-add `.route-fade` to restart animation. Reduced-motion guard skips.

- [ ] **Step 2: Verify**

Run build. Navigate `/` → `/coding` → `/` → content fades in each time, clicks work immediately.
Expected: PASS, no click block.

- [ ] **Step 3: Commit**

```bash
git add src/components/Motion.tsx
git commit -m "feat: route transition fade"
```

---

### Task 5: Add data attributes to markup (reveal, tilt, parallax, stagger)

**Files:**
- Modify: `src/app/page.tsx` (sections, stat cards, skill rows, blobs)
- Modify: `src/app/coding/page.tsx:101-105` (list items already staggered via `animate-rise`; add `data-reveal`)
- Modify: `src/app/music/page.tsx`, `src/app/gaming/page.tsx`, `src/app/learning/page.tsx` (root + major sections `data-reveal`)

**Interfaces:**
- Consumes: `[data-reveal]`, `[data-tilt]`, `[data-parallax]` from Tasks 1–2.

- [ ] **Step 1: Home `page.tsx`**

- Blobs (lines 59–60): add `data-parallax`.
- Sections/cards (`glass` blocks): add `data-reveal` + `data-tilt` to stat cards and the two main-column cards.
- `Skill` rows: add `data-reveal` to each `.group` wrapper; bar fill uses `data-count`-style reveal (bar animates width via `.is-in` → inline width already set; add `transition: width 1s` on fill when `.is-in`).
- Stagger: add `style={{ transitionDelay }}` or rely on observer batching (stagger via CSS `--i` var optional; keep simple — reveal all, no per-item delay needed beyond existing `animate-rise`).

- [ ] **Step 2: Route pages**

Add `data-reveal` to each page's hero `<header>` and primary card grids. Add `data-parallax` to the existing animated background blobs (music/gaming/learning already have them). No structural change.

- [ ] **Step 3: Verify full site**

Run `npm run build` then `npm run dev`. Scroll `/` → sections reveal, bars fill, counters run, cards tilt. Navigate all 4 routes → fade + reveal. Emulate reduced motion → static, fully visible.
Expected: all pass.

- [ ] **Step 4: Commit**

```bash
git add src/app/page.tsx src/app/coding/page.tsx src/app/music/page.tsx src/app/gaming/page.tsx src/app/learning/page.tsx
git commit -m "feat: wire reveal/tilt/parallax attributes across pages"
```

---

## Self-Review

- **Spec coverage:** reveal (T1/T5), bars fill (T5), tilt+parallax (T2/T5), route fade (T4), stagger (T5, existing `animate-rise` retained), counters (T3), gradient shift (T1 `shift` keyframe; applied to `body` background-size in T5 optional). All covered.
- **Step scan:** each step is one action with checkable result.
- **Type consistency:** `parseCount` signature used in T3 test and impl matches. `data-*` names consistent.
- **Review Focus:** reduced-motion (T1/T5), no-JS (T1), counter parse (T3), route click-block (T4), tilt reset (T2) — each has a test/manual check.
- **Proportion:** plan ≈ spec length; bodies limited to signatures + key CSS values.