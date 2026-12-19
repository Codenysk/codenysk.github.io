# Portfolio implementation report

## What changed

The starting point at 89fa8a0 was a React 18 single-page portfolio with duplicated project records, inactive navigation, an inert case-study button, 89 lint errors and 2 warnings. The original build occupied 9.7 MiB. The newer résumé confirmed the Cognizant position, Java work and graduation in 2025, superseding student copy and the unused certification list.

The new cover pairs the supplied portrait with a condensed name, a line drawing, registration marks and a circular work link. The design draws on the cover typography and editorial rhythm described in [Taras Migulko’s design notes](https://dribbble.com/shots/27613722-MONTGOMERY-Webflow-view) and the [live reference](https://montgomery-6ca9de.webflow.io/). The asymmetrical composition gives the long first name room to read. On phones the photo moves below the name. Black, paper and lime distinguish project browsing, career information and contact.

The homepage combines the index, work archive, experience, biography, expandable skills and direct email contact. Three case studies, a print-friendly résumé and a custom error page use the same navigation. The original photos, screenshots and PDFs remain in the workspace. A separate one-page public résumé excludes private contact details.

## Evidence and decisions

- Employer and role come from the latest résumé. SBI Card appears as a project using Temenos Kony Visualizer. Underrated is a separate product contribution using React Native, Java, Spring Boot and microservices. No additional employment dates or leadership claims were inferred.
- The earlier Git remote, résumé and portfolio identify Sukh767. The replacement remote and matching Scan & Dine workspace support Codenysk as the current GitHub link. Public repository names and file trees were checked. Those checks cannot establish individual authorship of every feature or production readiness.
- Scan & Dine distinguishes original team screenshots from the new workspace. Its expandable flow labels the proposed sequence and explains the boundary between a table and a visit. ProShop uses the storefront screenshots. The appointment study has an original illustration and no patient records. Live demo links and the old third-party form were omitted because their operation and delivery were unverified.
- React renders pages during the build. Vite 7 packages local static HTML, native browser interactions and responsive WebP images. The site has no runtime GitHub or font service dependency. CSS and SVG provide depth and motion without a WebGL runtime.
- Added Fontsource Anton and Manrope, tsx, Sharp, Prettier, Playwright Core and axe-core. Removed the Tailwind/PostCSS setup, MUI, Emotion, particle engines, animation and icon packages, theme, form, HTTP, media and scrolling dependencies. The final build occupies about 860 KiB, including the download and social art. Compressed browser JavaScript is approximately 0.82 kB.

## Validation

Ran npm ci, npm run assets, npm run lint, npm run build, npm run export, npm test, npm run test:browser and git diff --check. Tested discovery metadata both with and without a local HTTPS origin. Verified Vite development rendering and production preview. JavaScript is used throughout, so no TypeScript compiler step applies.

Chrome checked every route at 320, 375, 390, 768, 1024, 1440 and 1920 pixels. The suite verifies document width, keyboard disclosure, Escape, sticky offsets, smooth navigation, no-script browsing, download initiation and HTTP 404. The axe scans reported zero violations on six routes at three widths. Local captures are in dist-checks. Automated testing cannot establish full WCAG conformance.

| Local Lighthouse 12.8.2 mobile homepage | Result |
| --- | --- |
| Performance | 99 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |
| Largest contentful paint | 1.7 s |
| Cumulative layout shift | 0.061 |
| Total blocking time | 0 ms |

These results apply to one local lab run. Field INP, hosting latency, assistive technology and real-device behavior remain unmeasured.

## Release

Run npm run dev for local editing. Set SITE_URL to the final HTTPS origin and run npm run build. Publish only dist at the root of a static host with directory indexes and a custom 404 response. Verify the existing LinkedIn URL, which returned HTTP 999 to automated requests. Review the original tracked PDF and Git history before making the repository public. See README.md for content updates and asset regeneration. No commit, push or deployment was performed.
