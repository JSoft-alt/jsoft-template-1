# Water Atlas · Mirelle Motion-Edit Visual System

Water Atlas is the product (educational multi-page publication). The **visual system** follows the Mirelle — Motion Edit cinematic, high-fashion editorial aesthetic: forest green field, cream editorial surface, Plus Jakarta Sans, GSAP motion, Three.js particle aura, Iconify Solar icons.

## Product (do not replace)

- Name: Water Atlas (by JSoft)
- Chapters: cycle, oceans, freshwater, climate, people, science, library, about
- Cite every significant factual claim; no invented statistics
- Full-bleed layout — **no** framed pageShell border (edge-to-edge)

## Visual tokens (Mirelle)

| Token | Value |
|--------|--------|
| Field / outer bg | `#102818` |
| Selection | `#183f24` |
| Ink text | `#071009` |
| Cream surface | `#f4f1ea` |
| Active accent | `#ffe779` |
| Dot grid | `rgba(17, 53, 25, 0.22)` 0.0625rem dots |
| Font | Plus Jakarta Sans 200 / 500 / 600 / 700 |
| Icons | Iconify Solar Linear (`solar:star-linear`, etc.) |
| Motion | GSAP 3 + ScrollTrigger |
| WebGL | Three.js global `auraCanvas` particles |

## Layer stack

- z-50: `motionCurtain` preloader (tabular clock → 0008, 8s, expo.inOut lift)
- z-40: structural guides / L-brackets (optional, full-bleed)
- z-30: hero display type (`mix-blend-multiply` where used)
- z-20: nav, floating media clusters
- z-10: main chapter content (cream)
- z-0: `auraCanvas` on forest field

## Patterns to preserve

- Tabular-num preloader clock; staggered `data-enter` y-offsets
- Backdrop-blur navigation and badges
- Capsule-style active chips: `bg-[#ffe779]` + inset shadows
- Word-by-word GSAP on key headlines where appropriate
- Hover scale `1.03` / `duration-700` on media tiles
- Non-breaking spaces in tight label pairs (`Motion&nbsp;Edit` style → chapter labels)

## Common mistakes

- Do not reintroduce navy/cyan ocean UI as the primary system
- Do not wrap the site in a bordered rounded pageShell
- Do not swap Solar icons for generic Font Awesome
- Do not invent water statistics; keep Cite + lib/sources
