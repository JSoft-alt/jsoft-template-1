# JSoft Template

A production-quality multi-page Next.js template for a software development platform waitlist — premium dark midnight-navy editorial design with restrained indigo/cyan illumination.

## Routes

| Path | Description |
|------|-------------|
| `/` | Home landing page with pixel-canvas hero |
| `/platform` | Workspace pillars + HTML/CSS product visual |
| `/workflow` | Idea → plan → build → ship progression |
| `/waitlist` | Focused demo waitlist (client-side only) |
| `/privacy` | Template privacy policy |
| `/terms` | Template terms of use |

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- GSAP (`@gsap/react`) for scroll motion
- Componentry `PixelCanvas` hero interaction

## Scripts

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
```

## Notes

- The waitlist form is a **local demo**: validation, loading, and success states run entirely in the browser. Nothing is transmitted.
- Privacy and Terms pages include clearly marked **placeholder** sections for legal customization.
