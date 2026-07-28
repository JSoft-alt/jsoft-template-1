# JSoft Waitlist — gpt-taste design_plan

## 1. Python RNG Execution (deterministic)

```text
seed = len("Build a production-quality landing-page demo for JSoft...")  # 171
hero_idx   = seed % 3       → 0 → Cinematic Center
font_idx   = seed % 4       → 3 → Geist
comp1      = (seed//3) % 4  → 1 → Horizontal Accordions
comp2      = (seed//5) % 4  → 2 → Infinite Marquee (typography, not logos)
comp3      = (seed//7) % 4  → 0 → Inline Typography Images
gsap1      = (seed//2) % 4  → 1 → Image Scale & Fade Scroll
gsap2      = (seed//11) % 4 → 3 → Card Stacking
```

## 2. AIDA Check

| Stage | Section | Status |
|-------|---------|--------|
| Nav | Floating minimal nav + dual-layer CTA | ✓ |
| Attention | Cinematic center hero, wide H1, dual CTAs, product frame | ✓ |
| Interest | Gapless 5-card bento + horizontal accordions + capability marquee | ✓ |
| Desire | GSAP card stacking + scale/fade workflow story | ✓ |
| Action | High-contrast fake waitlist + refined footer | ✓ |

## 3. Hero Math Verification

- H1 container: `max-w-6xl` (ultra-wide)
- H1 size: `clamp(2.75rem, 5.6vw, 5.25rem)` via `.hero-headline`
- Copy: “Shape software with the calm of a studio.” → 2 lines on desktop, ≤3 on mobile
- NO stamp badges, pill tags, or hero stats

## 4. Bento Density Verification

- Grid: `md:grid-cols-12`, `grid-flow-dense`, `gap-px` (gapless visual)
- Cell math (12 cols × 3 rows = 36):
  - A: 8×2 = 16
  - B: 4×1 = 4
  - C: 4×1 = 4
  - D: 6×1 = 6
  - E: 6×1 = 6
  - **Total 36 / 36 — zero empty cells**

## 5. Label Sweep & Button Check

- No “SECTION 01”, “QUESTION 05”, or meta-labels
- Primary CTAs: `bg-white text-zinc-950` (perfect contrast on dark)
- Secondary: light border + white text on dark glass
- Footer / success states keep white-on-dark or black-on-white only

## Intentional limitations

- Waitlist is local-only (simulated success; no network)
- Footer secondary links (Studio notes, Careers, Contact) are non-navigating placeholders for a closed product
- External images via picsum.photos (grayscale/filtered for editorial tone)
