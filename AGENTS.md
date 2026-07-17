# TinySpark agent guide

These rules apply to the entire repository. Keep this file current when architecture or tooling changes.

## Product principles

- Build for children up to four years old, primarily on iPad portrait and landscape.
- Keep interactions cheerful, calm, forgiving, and understandable without reading skills.
- Use Dutch for all child-facing copy and spoken instructions.
- Keep tap targets at least 64 by 64 pixels.
- Never add accounts, advertisements, analytics, tracking, or personal-data collection.
- Never use a personal name in source, metadata, comments, configuration, or fallback names.
- Preserve offline use and graceful behavior when audio or speech synthesis is unavailable.
- Respect `prefers-reduced-motion` and the saved sound and motion settings.

## Required stack

- Use Node.js 26 and the pnpm version pinned in `package.json`.
- Use React, TypeScript, Vite, Tailwind CSS 4, and Motion already present in the project.
- Use pnpm only. Do not introduce npm or Yarn lockfiles.
- Keep Netlify configuration in `netlify.toml` and production output in `dist`.

## File and code rules

- Every handwritten source, configuration, test, and documentation file must stay at or below 500 lines.
- Generated files and lockfiles are exempt. Split a file before it approaches the limit.
- Keep components focused. Extract repeated UI or behavior into a well-named component or helper.
- Prefer direct imports. Do not create broad barrel files.
- Keep content, quiz logic, rendering, audio, and persistence separate.
- Keep quiz generators pure and accept an injected random function for deterministic tests.
- Use strict TypeScript types. Avoid `any`, unsafe casts, and duplicated domain shapes.
- Add comments only when a choice is not obvious. Keep comments short.
- Do not make unrelated refactors while implementing a focused change.

## Styling and interaction

- Use Tailwind utilities for component layout and styling.
- Keep shared design tokens, base styles, global keyframes, and truly reusable primitives in `src/styles.css`.
- Do not add a second styling system or component framework.
- Reuse the existing semantic colors, shadows, radii, typography, and motion language.
- Preserve the picture-book sky, clouds, rainbows, toy-like depth, and star mascot visual direction.
- Design mobile-first, then verify iPad portrait and landscape explicitly.
- Avoid tiny controls, hover-only interactions, rapid flashing, excessive motion, and noisy celebrations.
- Use Motion for purposeful feedback and always provide a reduced-motion path.

## Architecture

- `src/types/game.ts` owns shared game contracts such as `GameModule`, `LearningItem`, and `QuizRound`.
- `src/data/gameManifest.ts` is the central registry and lazy-load boundary for games.
- `src/features/<game>/module.ts` owns one game's content and pure quiz generation.
- Generic game UI belongs in `src/components/game` and must work from the shared contracts.
- App-wide state and versioned local persistence belong in `src/state` and `src/lib/storage.ts`.
- Audio behavior belongs in `src/lib/audio.ts`; feature modules only declare audio sources and speech text.
- Extend an existing shared contract only when generic UI needs the capability. Avoid game-specific checks in shared components.

## Adding a game

1. Add the new ID to `GameId` in `src/types/game.ts`.
2. Create `src/features/<game>/module.ts` implementing `GameModule`.
3. Define typed learning items and a pure `createRounds` function.
4. Add one lazy `import()` entry to `src/data/gameManifest.ts`.
5. Reuse `GameShell`, `LearnMode`, `QuizMode`, `AnswerGrid`, `ProgressStars`, and `CelebrationOverlay`.
6. Add a new visual variant to `GameVisual` only if existing variants cannot express the content.
7. Add content-completeness and quiz-generation tests.
8. Confirm progress storage safely handles the new game without breaking older saved data.
9. Verify the new chunk and assets are included in the production PWA build.

Do not eagerly import a game module into the app shell. Future games must not increase the initial bundle unnecessarily.

## Learning content and quizzes

- Each game should provide an exploration mode and a five-question quiz unless the product requirements change.
- Incorrect answers should give friendly feedback and allow another attempt.
- Correct answers may trigger a short animation and restrained celebration.
- Keep instructions concrete, positive, short, and suitable for Dutch preschool children.
- Use the shared star calculation: 3/5 earns one star, 4/5 earns two, and 5/5 earns three.
- Keep answer choices visually distinct and avoid trick questions.

## Audio and visual assets

- Store animal illustrations in `public/animals` as optimized square WebP files.
- Store animal audio in `public/audio/animals` as short normalized mono MP3 files.
- Use versioned filenames when replacing immutable cached assets, for example `eend-v3.mp3`.
- Use real, correctly identified animal recordings whenever available. Do not substitute synthetic sounds without explicit approval.
- Update `THIRD_PARTY_NOTICES.md` for every externally sourced or replaced audio file.
- Update `ASSET_NOTES.md` when illustration provenance or generation changes.
- Verify licenses before adding assets and retain the source, creator, and license link.
- Provide emoji or text fallbacks so a missing asset never blocks play.

## Persistence and privacy

- Keep progress in the versioned `tinyspark:v1` localStorage state.
- Treat stored data as untrusted and preserve safe fallback behavior for missing or corrupt values.
- Migrate intentionally when changing the schema; do not silently discard valid progress.
- Do not add remote storage or identifiers without explicit product approval.

## Testing and validation

- Add or update Vitest tests for content, pure logic, storage, and registry behavior.
- Use React Testing Library for user-visible component behavior.
- Do not add Playwright yet unless explicitly requested.
- Run these commands before handing off a code change:

```bash
pnpm lint
pnpm test
pnpm build
```

- Also run `pnpm typecheck` when diagnosing TypeScript independently.
- Verify responsive behavior at 390x844, 768x1024, 1024x1366, and iPad landscape for meaningful UI changes.
- For PWA or asset changes, verify the service worker precache contains the new files and no stale replacement paths.

## Git and deployment hygiene

- Never commit `.env*`, `.netlify`, `node_modules`, `dist`, coverage, logs, or editor state.
- Preserve unrelated working-tree changes and stage only files in scope.
- Keep commits focused and describe the user-visible outcome.
- Create a Netlify preview before a production deploy.
- Keep the live site name `tinyspark-kids`; do not invent a fallback containing a personal name.
