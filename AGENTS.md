# Orbit Lens development
- Repository: satellite tracker plus Earth Chronicle observation viewer, static browser application.
- Run `npm ci`, `npm test`, `npm run build` before handing changes back. Do not edit the generated `dist/app.js` directly; edit `src/`.
- Earth Chronicle is buildless; edit `dist/earth-chronicle/` directly. Keep links to both pages working under a relative hosting path.
- Preserve Japanese UI, accessible controls, responsive layout and existing orbit calculations.
- Stay within free data/API usage; do not introduce paid services, require secret API keys or increase external request frequency without explicit approval.
- Label predicted orbit vs observed satellite imagery, dates, source, resolution and missing data accurately. Never represent gaps or clouds as confirmed land changes.
- Do not publish or change visibility without explicit user request. Provide a review of behavior and tests.
