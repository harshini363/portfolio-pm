# Portfolio implementation plan
Revision 1 · Initial scope authorized by the user's request to plan and start the project. No separate plan approval is claimed.

## Outcome
Build a responsive React portfolio grounded in Harshini's resume, using the reference's cream background, oversized typography, blue folders and dark floating cards. Adapt the reference to product management, rather than copy its social-media content or invented performance figures.

## Flow
```mermaid
flowchart LR
  Visitor --> Navigation
  Navigation --> Sections
  ResumeData --> Sections
  Sections --> ResumeDownload
  Sections --> EmailClient
  MotionPreferences --> EffectLayer
  EffectLayer --> Sections
```

## Build steps
1. Scaffold Vite, React and strict TypeScript; extract resume facts into structured data.
2. Build hero, introduction, education, experience, projects, skills and contact sections with reusable section framing.
3. Add responsive styling, keyboard focus states, skip link, working anchor navigation and downloadable resume.
4. Verify TypeScript and production build; review desktop/mobile layout and contact/download links.
5. Later: add a dedicated effects layer for folder parallax, staggered reveals or pointer interactions. Keep content independent of animation, preserve semantic DOM and honor reduced-motion preferences. Load heavier effects only when needed.

## Architecture decisions
- Content lives in `src/data/portfolio.ts`; repeated section framing lives in `src/components/Section.tsx`.
- CSS variables define colors and motion duration. Stable `data-effect` attributes provide future animation targets without coupling content to an animation library.
- No backend is needed. Email opens the visitor's mail application; project cards summarize verified resume projects until case-study assets are supplied.

## Verification
Run `npm run typecheck` and `npm run build`. Manually review 375px and 1440px widths, keyboard navigation, anchor links, resume download, email and LinkedIn links, and reduced-motion behavior.

## Project showcase update
Implemented the supplied wordmark/card-fan design in `src/components/ui`, adapted to two resume projects and the existing blue palette. Added viewport-triggered entrance, pointer tilt, offscreen animation pause, local decorative artwork, and an anchor to the readable project details. Typecheck and production build pass. Browser visual verification remains pending.

User-requested refinement: removed the previous project-card grid and enlarged the 3D cards on desktop and mobile. The showcase CTA now links to contact; accessible project names remain available to screen readers.

## Certifications and case studies separation
User requested a dedicated certifications panel based on the supplied features-with-panel component and a separate case-studies section. Implemented a reusable Motion-powered list and sticky preview, inline mobile previews, keyboard-operable selection and reduced-motion support. Populated ten resume-listed certifications/coursework records without inventing certificate imagery or verification links. Renamed the existing 3D project showcase to Case Studies and updated section navigation and numbering. Typecheck and production build verified; browser visual review remains pending.

## Certifications carousel revision
Replaced the selectable list/sticky panel with the newly supplied Warp Carousel at user request. Retained all ten learning records, separate case studies, visible selection controls and readable course details. Disabled autoplay and reduced-motion dragging. Typecheck and production build pass; browser rendering has not yet been verified.

## Introduction Crowd Canvas
Integrated the requested Skiper39 Crowd Canvas beneath Harshini's introductory copy, with local sprite artwork, GSAP walking motion, responsive sizing, manual pause, reduced-motion handling, offscreen/background pausing and attribution. Existing biography and education remain readable. TypeScript and production build checked; browser visual verification remains pending.

## Page-by-page navigation
Replaced the continuous layout with seven individually mounted viewport pages using Motion exit/enter transitions. Wheel and vertical swipe move to adjacent pages at content boundaries; longer pages scroll internally. Added persistent previous/next controls, page indicators, hash deep links, browser-history support, focus management and reduced-motion transitions. Trackpad momentum is gated to avoid skipping pages. TypeScript and build pass; browser interaction/visual QA is pending.

Research: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll_snap and https://motion.dev/docs/react-scroll-animations. Chose discrete page transitions rather than continuous parallax to meet the request that previous pages disappear.

## Full-screen refinement
Removed the bottom page controls and old footer markup at user request. Removed the 1500px page-width cap and fixed footer height deductions. Each section now fills the actual scroll viewport below the responsive header using container-relative height. Scroll, swipe, keyboard, header links and history navigation remain available.

## Edge-to-edge case studies
Expanded the blue canvas to the full page viewport. Removed the outer section labels and the internal Portfolio 2026 label, navigation links and contact CTA. Kept the case-study wordmark, cards and supporting note.

## Unified introduction
Removed section metadata and crowd UI chrome. Stacked the heading, biography and crowd on one cream background; relocated education to Beyond the Brief. Kept attribution in source and README, and retained automatic reduced-motion and offscreen pausing.

## Work experience redesign
The user approved a custom scroll-reveal grid after Skiper104 proved unavailable through the public registry (official component is Pro-only). Implemented original viewport-entry reveals using the existing Motion dependency. Removed work-section metadata, adopted the introduction's cream background and centered title, and grouped resume evidence and results into two responsive cards. TypeScript and production build pass. Browser interaction and visual verification remain pending.

## Seamless certifications page
Removed section metadata and the separate source caption, centered the heading, and expanded the borderless carousel across the cream page surface. Kept dates and learning details on each card and retained carousel navigation controls. Height responds to the page viewport; short screens preserve scrolling.

## Certification carousel visual refinement
Matched the glow override to the page background to eliminate colored top/bottom bands. Reduced lens warp to 0.12, enlarged front-card geometry with corresponding drag/click coordinate updates, and constrained the carousel to 1100px with soft outer-edge masking so distorted side cards occupy less of wide screens.

## Editorial hero implementation
Applied the customized hero prompt at user request. Replaced only the home page with a portrait-free editorial layout using Harshini's name, biography, two interactive dossiers, product-thinking notes and existing profile links. Retained the app header and six-page navigation. Adapted the reference's hinged-cover structure and abstract SVG art; used scoped CSS and existing Motion rather than adding a Tailwind reset or icon dependency. Typecheck and build pass. Browser verified desktop/mobile rendering and key interactions; fixed cover depth and mobile spread clipping found during inspection. Other viewport sizes and system reduced-motion behavior remain unverified in-browser.
