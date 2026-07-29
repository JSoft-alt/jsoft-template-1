Recreate the website "Mirelle — Motion Edit" with high visual fidelity as a Tailwind CSS and GSAP-based landing page. The result must match the supplied reference website exactly, preserving its cinematic, high-fashion editorial aesthetic.

Preserve source quirks:
- The copyright year is explicitly set to 2047.
- The phone number format (+1 872 604 9211) and "studio@mirelle.co" email.
- The specific loading sequence timing (8-second countdown).
- Use of non-breaking spaces in headline spans.

CRITICAL FIDELITY CONSTRAINTS
- Must include the "motionCurtain" preloader sequence with the tabular-num clock counting to 0008.
- No layout simplification: The site uses a nested grid within a "pageShell" container (rounded-2rem, border-white/15, shadow-34).
- The main background uses two distinct WebGL/Three.js layers: a global "auraCanvas" particles system and a section-specific "webgl-canvas" behind the Hero 3D cards.

TECH STACK / DEPENDENCIES
- Framework: Tailwind CSS (CDN).
- Animation: GSAP 3.12.5 (Core, Draggable).
- 3D Engine: Three.js (r134).
- Icons: Iconify (Solar Linear set).
- Fonts: Plus Jakarta Sans (500, 600, 700).

GLOBAL STYLE
- Colors: Background #102818; Selection #183f24; Text #071009.
- Patterns: Gradient overlays and transparent dot grids (rgba(17, 53, 25, 0.22) 0.0625rem dots).
- Cursor: grab/grabbing for 3D cards.

ASSET MAP
- Logo Star Icon: solar:star-linear
- 3D Hero Images: https://images.unsplash.com/photo-1490481651871-ab68de25d43d, https://images.unsplash.com/photo-1539109136881-3be0616acf4b, https://images.unsplash.com/photo-1509631179647-0177331693ae, https://images.unsplash.com/photo-1550614000-4b95d466f272, https://images.unsplash.com/photo-1483985988355-763728e1935b
- Editorial Frames: https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/7b605ebf-2b31-48cd-b76c-e990beff170e_1600w.png (Emerald), https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/e022b1ea-de39-4fef-beae-8d8dcab6a3c3_1600w.png (Resort)
- Videos: https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/generated-videos/2e815afb-cac1-4c01-90e1-cf3810246e35/1783947941092-b43683e8-55ab-4147-a798-45116a6b5627.mp4 (Cream dress), .../1783948082022-305ce0d6-4a58-4c37-98b5-370425c7febb.mp4 (Golden earring)

MEDIA BEHAVIOR
- 3D Hero Cards: GSAP Draggable enabled. Cards have individual z-depths (-80 to -350), rotationX/Y offsets, and a continuous sine-wave floating animation.
- Collection Videos: Use `data-aura-video-preset`. "Cream summer dress" plays on hover. "Golden earring" loops when 35% in-view.

LAYER STACK / POSITIONING MAP
- z-50: motionCurtain (Loading screen)
- z-40: frame-container (L-bracket corner markers and structural lines)
- z-30: Hero Typography ("Creative Studio") with mix-blend-multiply
- z-20: Hero Header/Footer and 3D Card Cluster
- z-10: Main Page Content
- z-0: auraCanvas (Global WebGL particle background)

SECTION 1 - HERO MOTION AREA
- Layout: Absolute positioned frame with structural vertical lines at 15% and 85% width.
- Interaction: Mousemove listener that rotates the entire card cluster (rotationY: x, rotationX: -y) and counter-shifts the text.
- Typography: "Creative Studio" in font-extralight, text-[16rem], leading-[0.8]. "Studio" is italic and transparent with a neutral-900 to neutral-400 gradient clip.

SECTION 2 - SEASON MOTION EDIT
- Copy: "A quieter way to make an entrance." (Animated word-by-word with GSAP).
- Feature: Central frame (z-20) with "Look 07" overlay badge (backdrop-blur-md) and a play icon.
- Side Items: Floating avatars (Nora Vale, etc.) with `back.out(1.6)` entry animations.

SECTION 3 - CAPSULE BOARD
- Layout: Horizontal category tabs (Outerwear, Women, etc.). Active state: bg-[#ffe779] with inset shadows.
- Grid: 4-column article display with mixed video and image assets, all featuring transition-duration-700 and scale-103 hover effects.

GLOBAL ANIMATION / INTERACTION RULES
- Preloader Timeline: Clock updates via GSAP `onUpdate`, curtain lifts with `expo.inOut`, and section elements (nav, kicker, introCopy) enter with staggered y-offsets.
- Floating Elements: Staggered sine-wave animation on frameRight/frameLeft and avatars (y: 10, duration: 3.6, yoyo: true).
- Form: Newsletter validation triggers a "Thank you" status message in `[data-newsletter-msg]`.

COMMON MISTAKES TO AVOID
- Do not use standard CSS hover for the 3D cards; it must be GSAP-driven for the perspective-3d effect.
- Do not omit the `backdrop-blur` on the navigation and card overlays.
- Do not replace the custom SVG-like Iconify icons with generic font-awesome icons.
