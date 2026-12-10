# ADR-0001 — Full redesign, keep data + purple glass theme

- **Status:** Accepted (grill complete 2026-12-08; all 7 decisions confirmed by user)
- **Date:** 2026-12-08
- **Context:** Previous pass unified Gaming/Music/Learning into purple glass. User now wants a full new design (`ออกแบบใหม่ทั้งหมด`) while keeping content and theme as-is. Grill-with-docs: one question at a time, recommended answer each time; record confirmed answers here + glossary.

## Fixed (given by user, not open)

- **Data:** `src/config/resumeConfig.tsx` unchanged — all copy/progress/links stay.
- **Theme:** purple gradient + glass + IBM Plex Sans / JetBrains Mono stays (`globals.css`, light+dark).
- **Scope:** all pages — `/`, `/gaming`, `/music`, `/coding`, `/learning`, `/hobbies`, 404.

## Confirmed decisions

1. **Layout anchor / aesthetic direction — A + C (confirmed 2026-12-08)**
   Editorial asymmetric typography (A) over a bento dashboard grid (C), inside the
   existing purple glass theme. Not a single-page dossier (B rejected). Anchor =
   oversized display type + accent rule (A) framing uneven bento tiles (C).

2. **Home hero — A: type-first left + overlapping photo right (confirmed 2026-12-08)**
   Oversized name left-aligned; profile photo as an overlapping tile on the right;
   stats become a horizontal bento strip below the hero. Mobile stacks in order.

3. **Navigation — A: persistent top bar on every page (confirmed 2026-12-08)**
   One responsive bar: short name left, Gaming/Music/Coding/Learning/Hobbies links,
   contact action right. Current page indicated by underline/weight, not color alone.
   Back-link-only rejected (too much travel); separate mobile bottom bar rejected (two systems to maintain).

4. **Cards — A: true uneven bento (confirmed 2026-12-08)**
   Tile size follows information weight (e.g. 5-star game larger, hero/experience
   tiles wider); all tiles stay purple glass — variety is proportion, not color.
   Mobile collapses to one column in reading order.

5. **Motion — A: keep reveal/counter/bar-fill/route-fade, cut tilt+parallax (confirmed 2026-12-08)**
   Sparse, purposeful motion only; cursor tilt and blob parallax removed so type and
   bento stay readable (and touch devices lose nothing). Reduced-motion still honored.

6. **Fonts — A: keep IBM Plex Sans + JetBrains Mono, grow the type scale (confirmed 2026-12-08)**
   No new font, no license risk, no extra load. Novelty comes from editorial scale
   (display name, large faded section numbers, mono labels), not a new typeface.

7. **Per-page identity — A: distinct layout per page, same material (confirmed 2026-12-08)**
   One purple glass theme everywhere; no per-page accent colors. Pages differ by
   structure: Gaming = stars + mastery bars as heroes; Music = first track as a wide
   now-playing tile; Learning = readable progress rows; Coding = one wide project tile.
   Uniform template (B) and per-page colors (C) rejected.

## Glossary (proposed)

| Term | Meaning in this redesign |
|---|---|
| Glass | Existing `.glass` surface in `globals.css` — blur 15px, 1px light border. |
| PageShell | Shared frame in `src/components/ui.tsx` (bg-grid, orbs, container). |
| Anchor | The one recognizable visual signature per frontend-design mandate. |

## Alternatives considered

- Keep current uniform glass cards only (previous pass) — rejected by user ("ออกแบบใหม่ทั้งหมด").
- New theme/colors — rejected by user ("ธีมไว้แบบเดิม").
- Single-page dossier, all sections on `/` (B) — rejected by user; picked A + C instead.
