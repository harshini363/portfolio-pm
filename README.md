# Harshini Aggarwal — Portfolio
React + TypeScript + Vite portfolio based on the supplied resume and visual reference.

## Run
```sh
npm install
npm run dev
```

## Verify
```sh
npm run typecheck
npm run build
npm run preview
```

Edit experience and project content in `src/data/portfolio.ts`, page composition in `src/main.tsx`, and design tokens/layout in `src/styles.css`. The original resume is served from `public/`.

## Future visual effects
Use `data-effect` targets for a separate animation hook/component. Keep transforms on decorative wrappers, use IntersectionObserver for viewport triggers, clean up listeners, and gate effects with `prefers-reduced-motion`. Add animation libraries only when the chosen effect needs them. Fonts use Google Fonts with local sans-serif fallbacks.

See `docs/plans/portfolio-plan.md` for the implementation plan. Project summaries are based on the resume; full case studies and personal imagery can be added when available.

## Animated project showcase
`src/components/ui/wordmark-card-hero.tsx` adapts the supplied component. IntersectionObserver starts the reveal when the section enters view; pointer movement tilts the cards. Offscreen breathing pauses, listeners are cleaned up, and reduced-motion users see a static composition. Decorative sliced cards are hidden from assistive technology; a screen-reader-only list provides the project names and categories. Local abstract SVG artwork replaces unrelated client photos.

The UI component folder follows the conventional shadcn layout under this app's `src` directory. This component uses scoped CSS and React, so Tailwind and shadcn are not runtime dependencies. If future components require that stack, initialize shadcn with `npx shadcn@latest init`, choose Vite, configure the `@/*` alias to `src/*` in TypeScript and Vite, and use the CLI's Tailwind setup. Review generated global styles before merging them with the existing portfolio theme.

## Certifications and case studies
Certifications now use the supplied Warp Carousel in `src/components/ui/warp-carousel.tsx`, composed by `src/components/Certifications.tsx`. Ten resume records appear as gradient cards with the year at the top, followed by the full title and course details, and the issuer at the bottom. Selected content is also available to screen readers. Drag/swipe, arrow keys and previous/next buttons navigate. Autoplay is disabled for reading; reduced-motion mode uses fades and disables dragging. No certificate scans or credential verification links are implied.

Case studies remain separate under `#case-studies`. The replaced list/sticky-panel component has been removed. The carousel uses React and native canvas/WebGL without Tailwind or shadcn runtime dependencies.

## Introduction crowd
The introduction includes an adaptation of Skiper UI's `skiper39` Crowd Canvas in `src/components/ui/skiper39.tsx`. It uses GSAP and a local Open Peeps sprite sheet. The official registry source was retrieved through the shadcn CLI and adapted to existing CSS without requiring a Tailwind reset. The crowd pauses offscreen, in background tabs, with reduced-motion preferences, . Resize observers and animation resources are cleaned up on unmount.

Attribution: [Skiper UI / Skiper39](https://skiper-ui.com/v1/skiper39), by @gurvinder-singh02; original crowd inspiration by [zadvorsky](https://codepen.io/zadvorsky/pen/xxwbBQV); illustrations by [Open Peeps](https://www.openpeeps.com/). Skiper UI's free license requires attribution, retained here and in the component source.

## Portfolio pages
`src/components/PageDeck.tsx` shows one section at a time, with slide/fade transitions and hash URLs (`#about`, `#work`, etc.). Scroll within long sections, then scroll again at the boundary to change pages. Header links, browser Back/Forward and vertical touch swipes also navigate. Pages fill the full width and all available height below the header; there is no bottom page-navigation bar. Arrow/Page keys work when the page viewport is focused; carousel arrow keys remain local. Reduced-motion mode removes the transition movement. These are client-side hash pages, not separate server routes.

The introduction uses a continuous cream background, stacked heading and biography, and a full-width crowd underneath. The visible crowd label, credits and pause control were removed at user request; source attribution is preserved above.

## Work experience reveal grid
`src/components/WorkExperience.tsx` is an original Motion-based implementation, authorized after the requested Skiper104 public registry returned 404 and its official page identified it as Pro-only. No Pro source is bundled. The seamless cream work page has a centered heading, two resume-backed experience cards, and company-specific results. Cards reveal on viewport entry with perspective, vertical movement and a clipping mask; reduced-motion users see static content. Desktop uses two columns; narrower screens stack cards and preserve internal page scrolling.

## Editorial hero
`src/components/HarshiniHero.tsx` replaces the folder hero with oversized name typography, manually selectable project dossiers and short product-thinking notes. `src/data/hero.ts` holds the content; `src/components/harshini-hero.css` isolates the layout. Hardcover interaction and the two abstract cover illustrations are adapted from the user-supplied Elias reference. The composition deliberately omits the unrelated author portrait, uses the existing fonts and Motion dependency, and retains the global header and PageDeck.

The opening ink reveal plays once per app session; notes type once per selection instead of cycling indefinitely. Reduced-motion users see static text. A seal click changes local visual state only. Project covers open independently of the case-study navigation link. Resume, LinkedIn and email links use existing profile data.

Verified TypeScript and production build. Browser checks covered 1440×900 desktop, 390×844 mobile, both dossier selections, open/close and Escape, note selection, case-study navigation and browser Back. No console errors were observed. Additional tablet, very short viewport and OS reduced-motion testing remain manual checks.
