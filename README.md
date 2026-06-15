# Training Gateway

A premium, one-page public **front door** into a guided e-learning experience.
"The Threshold": a cinematic doorway from dark to light that introduces the
training, builds trust, and points to one action — entering the platform.

Built with **Vite + React + TypeScript** and **CSS Modules** with a strict
design-token system. No UI framework, no animation library, no backend.
The build is fully static and can be hosted anywhere (a domain root or a
subfolder, since asset paths are relative).

---

## Run it

```bash
npm install
npm run dev        # local dev server
npm run build      # type-check + production build to /dist
npm run preview    # preview the production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

---

## Replacing the placeholder content (the only file you usually need)

**`src/content/landing.ts`** holds every word and the CTA link. It is typed by
`src/content/types.ts`, so the build fails if a field is missing or the wrong
shape — you cannot accidentally break the layout by editing copy.

1. **CTA link** — set `TRAINING_URL` at the top of `landing.ts`. It is reused by
   the hero button, the header button, and the final button, so you set it once.
2. **Training name** — set `brand.name` (and `footer.legal`).
3. **Copy** — edit the `hero`, `transformation`, `journey`, `experience`,
   `features`, `trust`, and `finalCta` sections. Each is documented inline.
   - The hero highlights one phrase: keep `hero.headlineAccent` as an exact
     substring of `hero.headline`.
   - Journey steps, feature items, and preview cards are arrays — add, remove,
     or reword entries freely.
4. **Page title + social/meta** — update `<title>` and the meta tags in
   `index.html`.

### Images

- The hero atmosphere is optional and decorative. Drop a replacement at
  `public/hero-atmosphere.jpg` (abstract, dark, no text). If the file is absent
  the CSS aurora carries the look, so nothing breaks.
- The favicon / brand glyph is `public/favicon.svg`.

---

## How it is organised

```
src/
  content/        landing.ts (copy + link) · types.ts (shape)
  styles/         tokens.css (design system) · global.css (base + reveal + a11y)
  hooks/          useReveal.ts (scroll-in animation)
  lib/            cx.ts (class join) · style.ts (CSS-var inline styles)
  components/
    icons.tsx
    primitives/   CTAButton · GlassCard · SectionShell
    visuals/      PortalBackdrop · FloatingPreviewCard · PreviewMock
    sections/     HeroSection · TransformationSection · JourneySection
                  JourneyStepCard · ExperiencePreviewSection · PreviewCard
                  FeatureGrid · TrustSection · FinalCTASection
    layout/       SiteHeader · SiteFooter
    LandingPage.tsx   (composes the sections in order)
  App.tsx · main.tsx
```

- **Design tokens** live in `src/styles/tokens.css`. Every colour, space,
  radius, shadow, font size, and motion value is a variable there. To rebrand
  the look (for example, change the accent colour), edit the tokens — not the
  components.
- **Motion** is CSS-driven and respects `prefers-reduced-motion`.
- **Accessibility**: one `<h1>`, section `<h2>`s, labelled landmarks, a skip
  link, keyboard-operable CTA, and visible focus states.
