# Project memory

## Product intent & audience

- **AgriVision** — agricultural satellite-monitoring SaaS MVP for a college-level ML hackathon.
- End users include farmers and judges; prioritize simple language over ML jargon, with tooltips for NDVI, healthy vegetation, crop stress, satellite monitoring.
- Four core sections: Dashboard, Satellite Analysis, Analytics, Recommendations — all interactive, not static mockups.

## Brand personality & voice

- Professional yet farmer-friendly; transparent and honest about what demo data can/cannot show.
- Possible concerns framed as possibilities, never confirmed diagnoses; NDVI is never claimed to explain stress causes.

## Visual design & UX direction

- Dark green sidebar (AgriVision logo, user profile, notifications, current date); collapses to slide-in mobile menu; React Router navigation.
- Dashboard: stat cards (total area, healthy %, stressed %, avg NDVI), donut chart, field list, recent activity.
- Crop health color coding: green = healthy, yellow = moderate, red = stress, always with a legend.
- Recharts used for all charts (NDVI line/area with date filters, health donut, historical comparison with improvement/decline %); responsive.
- Recommendation cards show issue, field, reason, action, priority; attention list shows field, NDVI, category, priority.
- Clear empty states (no image/field selected) and loading/error states throughout.

## Decisions, constraints & rationale

- Template is TypeScript + Vite + Tailwind + lucide-react; TS was retained (allowed architecture adjustment). Added Recharts and React Router as required dependencies.
- Uploaded RGB images are preview-only; demo/sample results (Field A West Bengal, B Punjab, C Maharashtra) are clearly labelled "Sample data" — never presented as real NDVI, which needs NIR + Red bands.
- Backend prep for teammate's Flask API: dedicated service file with `POST /predict`, `GET /fields`, `GET /analytics`, `POST /analyze-image`; base URL via `VITE_API_BASE_URL` env var; demo data fallback when backend unreachable; API calls kept out of components; no hardcoded predictions in UI.
- Folder structure follows the spec (components/, pages/, services/api, data/demoData) with minor adaptations for TS.
- Build passes cleanly; font import moved to top of stylesheet to fix CSS import-order warning.

## Open questions & assumptions

- No real multispectral/satellite data yet; historical trends are labelled demo data until backend integration.
- Backend response schema assumed from spec example (field_name, ndvi, crop_health, healthy_percentage, stressed_percentage, recommendation).
- Exact field boundaries/geometries for real satellite analysis not yet defined.
- No authentication implemented; no secure storage concerns currently in scope.