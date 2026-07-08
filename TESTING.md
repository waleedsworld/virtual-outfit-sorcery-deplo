# Testing

VirtualFit ships with an automated test suite covering the core try-on flows.

## Test stack

- **Unit & component tests** — [Vitest](https://vitest.dev) + `@testing-library/react`, running in a jsdom environment. Config: `vitest.config.ts`, shared setup: `src/test/setup.ts`.
- **End-to-end smoke tests** — [Playwright](https://playwright.dev) driving headless Chromium against the built (`vite preview`) app. Config: `playwright.config.ts`, specs in `e2e/`.

## Running

```bash
# unit + component tests (single run)
npm run test

# watch mode
npm run test:watch

# with coverage report
npm run test:coverage

# end-to-end smoke tests (builds + serves the app automatically)
npm run test:e2e
```

Playwright needs its browser binary once per machine:

```bash
npx playwright install chromium
```

## What is covered

| Area | Test file |
| --- | --- |
| `cn` class-name helper | `src/lib/utils.test.ts` |
| Try-on API service (request shape, success blob, error paths, network failure) | `src/services/tryOnService.test.ts` |
| SEO `MetaTags` (title, description, Open Graph, canonical) | `src/utils/MetaTags.test.tsx` |
| `UploadArea` (validation, callbacks, preview) | `src/components/UploadArea.test.tsx` |
| `Navbar` links / routes | `src/components/Navbar.test.tsx` |
| App routing (home + 404) | `src/App.test.tsx` |
| Landing, Try On, Islamic Try On, 404, client-side nav | `e2e/smoke.spec.ts` |

## CI

`.github/workflows/ci.yml` runs the build + unit tests and the Playwright smoke
suite on every push to `main`/`enh/*` and on pull requests.
