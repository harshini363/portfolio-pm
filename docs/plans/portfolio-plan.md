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
