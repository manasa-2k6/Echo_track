# EcoTrack

EcoTrack is a responsive, local-first carbon footprint awareness application. It helps people estimate their footprint, record everyday activities, understand their highest-impact categories, and follow achievable reduction actions.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. For a production bundle, run `npm run build`. Run the test suite with `npm test`.

## Architecture

- `src/config/emissionFactors.ts` — updateable emission factors and benchmark values.
- `src/lib/calculations.ts` — deterministic calculation and input-sanitization functions.
- `src/services/storage.ts` — local persistence boundary, designed to be replaced by an API adapter.
- `src/context/EcoContext.tsx` — application state and user actions.
- `src/pages` and `src/components` — routed pages and reusable interface components.

The application uses React, TypeScript, Tailwind CSS v4, React Router, Recharts, and Lucide icons. No API keys or external services are required.

## Calculation methodology and assumptions

An activity estimate is `activity amount × emission factor = kg CO₂e`. Category and total values are sums of those estimates. The included factors are illustrative averages and are intentionally centralized for review or replacement with authoritative, location-specific factors. Results are directional estimates, not a certified carbon audit. Electricity grids, vehicle efficiency, product supply chains, and individual circumstances can materially change real emissions.

The sample profile and activity history make every screen useful on first launch. All changes are saved under a versioned key in browser `localStorage`.

## Accessibility

EcoTrack uses semantic landmarks, keyboard-operable controls, visible focus indicators, labelled dialogs and forms, an accessible skip link, textual chart summaries, sufficient contrast, responsive layouts, and reduced-motion support.

## Security and privacy

Data stays in the current browser unless the user explicitly exports it. Text input is length-limited and sanitized; numeric input is bounded and validated. React escapes rendered content by default. There are no secrets in client code and no unnecessary personal fields. Users can export JSON or CSV and delete their local data. A production backend should additionally use authenticated requests, server-side validation, encryption in transit and at rest, rate limiting, and a documented retention policy.

## Testing

The Vitest suite covers core emission math, category aggregation, invalid numeric values, sanitization, landing-page navigation, and accessible activity controls. High-value additions for production would include browser tests for onboarding, activity editing, recommendation completion, export, and deletion.
