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
