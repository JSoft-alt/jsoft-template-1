Recreate the website "JSoft" with high visual fidelity as a Tailwind CSS and HTML site. This is a dark, premium cinematic portfolio for a filmmaker and AI creative director featuring glass-morphism, sophisticated grid layouts, and animated dashboard-style UI elements.

Preserve source quirks:
- The sidebar icons in the "About" dashboard have a fixed width/height container (w-6 h-6) but use iconify-icon with stroke-width 1.5.
- The "Sound Design" card has an inline style for a keyframe animation named `loadBar` and a `fadeInText` delay specifically hardcoded at 2s.
- The "Production Packages" section uses a manual `transform md:-translate-y-4` on the middle card to create a staggered effect.
- The background uses a specific Unicorn Studio script and a `data-us-project="uFY4IYPs2LU8fWm96Im2"` identifier for a WebGL aura effect.

CRITICAL FIDELITY CONSTRAINTS
- Background Aura: Must use the specific mask-image linear gradient: `linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)` to fade the WebGL background near the bottom.
- Glass Morphism: All `glass-card` elements must use `backdrop-filter: blur(20px)`, a white/3 at 3% opacity background, and a double inset shadow for the rim light effect.
- Stacking: Floating images in the hero section must follow exact z-index layering from 61 to 64, with hover states elevating them to z-[100].

TECH STACK / DEPENDENCIES
- Tailwind CSS (CDN)
- Iconify Icon (`iconify-icon` library)
- Lucide Icons (CDN)
- Google Fonts (Inter: 400, 500, 600)
- Unicorn Studio (v1.4.29) for the WebGL background project `uFY4IYPs2LU8fWm96Im2`.

GLOBAL STYLE
- Body: `bg-[#09090b]`, `text-white`, `font-sans (Inter)`. Selection color: `selection:bg-white/10`.
- Custom scrollbar classes (`dash-scroll`) for dashboard-style overflow areas.

ASSET MAP
- Profile Image: https://framerusercontent.com/images/0uwABNy5TRleiBRoT7V8TZ2M.jpg
- Portfolio Item 1 (WokTok): https://framerusercontent.com/images/IEZfKYaYlMD4sF92tJYDfU8V63s.png?scale-down-to=512
- Portfolio Item 2 (TDI Ducati): https://framerusercontent.com/images/HH1F2eqLFAHHTRzwkfts5H2fabc.png?scale-down-to=512
- Portfolio Item 3 (AI Speaks): https://framerusercontent.com/images/NDXwOzcYenNx6owjitm5Tas03E.png?scale-down-to=512
- Portfolio Item 4 (Typography): https://framerusercontent.com/images/SatrHQ6HyTlGnoAw83cqmCiB9GA.png?scale-down-to=512
- Portfolio Item 5 (Hoopr): https://framerusercontent.com/images/fYCqyJi7CLauCqjWqNmIBCzZpVI.png?scale-down-to=512
- Portfolio Item 6 (Urban Company): https://framerusercontent.com/images/35YrAk8JRcJnUVzJ2PcmQXObno.png?scale-down-to=512

LAYER STACK / POSITIONING MAP
- Fixed Background: `aura-background-component` (z-10) -> Glow effects (z-0) -> Top central line (z-10).
- Fixed Header: z-50, backdrop-blur-sm on buttons.
- Main Hero: z-20 container. Left side (content), Right side (z-50 container with absolute glass-cards).
- Glass Cards: Absolute positioning using percentage top/left/right/bottom values and varying rotations (-4deg to 4deg).

SECTION 1 - NAVIGATION
- Logo: `solar:clapperboard-play-linear` + "Prince Gaur".
- Links: Work, About, Services with `solar:alt-arrow-down-linear` icons.
- CTA Button: Dual-layer text animation. On hover, original text translates Y by 8 (opacity 0), and clone text translates Y from -8 to 0 (opacity 100).

SECTION 2 - HERO
- Heading: Uppercase, Inter font, tracking-tight. Features "Cinematic Films / Powerful AI / Made With Soul" (zinc-500).
- Right-side cluster: 6 floating image cards with `glass-card` class, `object-cover` images, and a play icon overlay that appears on hover.

SECTION 3 - SERVICES
- Grid: 3-column on LG, 2 on MD. Cards use `bg-[#0e0e11]` and `hover:scale-[1.02]`.
- Content: "Video Editing" card shows a mock timeline with lucide check-circles. "AI Video Generation" shows a mock prompting UI with a `loader-2` spinning icon. "Color Grading" shows LUT badges.
- Sound Design Card: Features a custom CSS animation for the `Master Bus` audio bar that grows from 10% to 95% over 2s.

SECTION 4 - ABOUT (DASHBOARD)
- Container: `bg-[#0e0e11]/80`, `backdrop-blur-2xl`, `rounded-[2rem]`, `min-h-[850px]`.
- Sidebar: Vertical bar with circular profile image and tool icons (`solar:widget`, `solar:camera`, etc.).
- Content: Grid of skill cards (Premiere Pro, After Effects, etc.) using `bg-white/[0.02]`.
- Render Graph: A custom bar chart using `bg-gradient-to-t from-zinc-600/30 to-white/90` with varying heights (20% to 100%).

SECTION 5 - PACKAGES
- Layout: Max-w-5xl, 3-column grid.
- Popular Card (Middle): `bg-[#131316]`, `md:-translate-y-4`, features a top border light gradient and a `bg-white` CTA button with black text.

GLOBAL ANIMATION / INTERACTION RULES
- Entrance Animation: `animationIn` keyframe (opacity 0, translate 30px, blur 8px -> opacity 1, translate 0, blur 0).
- Intersection Observer: JavaScript logic to add `.animate` class to `.animate-on-scroll` elements when 20% visible.
- Button Hover: Smooth cubic-bezier transition (0.15, 0.83, 0.66, 1) with translate-y changes and glass highlight shifts.

COMMON MISTAKES TO AVOID
- Do not use generic icons; use only Iconify `solar:` and Lucide prefixed icons.
- Do not omit the `glass-highlight` absolute overlay on the hero image cards.
- Do not use standard grid gaps for the hero cluster; use the absolute positioning provided in the source inventory.
