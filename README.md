# Axis & Insights — Company Website

A zero-build static website built around the official **Axis & Insights** brand identity (navy `#0F1F31`, gold `#C3A350`).

## Structure

- `index.html` — Semantic page structure with Open Graph & Schema.org metadata
- `styles.css` — Architectural editorial stylesheet matched to the logo typography and palette
- `script.js` — `SITE_CONFIG`, underline study framework tabs, founder bio tabs, navigation, and zero-backend discovery brief builder
- `assets/`
  - `logo-mark.png` — Transparent gold waveform-axis mark (header & footer)
  - `logo-full.png` — Transparent full Axis & Insights lockup (founder plate)
  - `logo-original.jpg` — Original supplied logo
  - `favicon.png` — 128×128 navy & gold favicon
  - `story-1-globe.jpg` through `story-5-research.jpg` — 5 cohesive dusk/blue-hour frames for the scroll-zoom opening sequence (globe → apartment → room → hands → research dashboard)
  - `hero-architecture.jpg` — Additional architectural image (unused after switching to scroll-zoom opening)
  - `approach-workspace.jpg` — Editorial conference table photograph

## Quick Customization

Open `script.js` and edit `SITE_CONFIG` at the top:

```js
const SITE_CONFIG = {
  companyName: "Axis & Insights",
  founderName: "Vikram Ramesh",
  email: "admin.axisandinsights@gmail.com",
  linkedinUrl: "https://www.linkedin.com/company/axisandinsights/",
  locationLabel: "India · Working across global time zones",
};
```

## Free Hosting

- **Netlify Drop**: Drag the entire folder onto Netlify Drop for an instant HTTPS site.
- **Cloudflare Pages / Vercel / GitHub Pages**: Deploy the root folder with no build step.
