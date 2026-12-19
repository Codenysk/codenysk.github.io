# Sukharanjan Jana — software developer

An editorial portfolio with an illustrated cover, a work index, three engineering case studies, experience, education and contact links. The homepage keeps the career story together. Individual projects and the résumé have their own shareable URLs.

## Local setup

Use Node.js 22.13 or newer in the 22.x line and npm. Development and production builds need no credentials.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Restart after adding a route or changing environment configuration. The dev server watches edits to existing files in src, scripts and static.

| Command | Purpose |
| --- | --- |
| npm run lint | Run ESLint on source and build scripts |
| npm test | Build and check HTML, internal links, public PDF selection and discovery metadata |
| npm run build | Write the production site to dist |
| npm run preview | Serve the build locally with custom 404 handling |
| npm run test:browser | Check the latest build in installed Google Chrome using Playwright Core and axe |
| npm run assets | Rebuild WebP sizes from local originals with Sharp and copy font licenses |
| npm run export | Build, print the public résumé to PDF and capture the social cover using Chrome, then rebuild |

The browser suite starts a temporary local preview. It tests 320, 375, 390, 768, 1024, 1440 and 1920 pixel widths. It saves screenshots and runs axe at 390, 768 and 1440. See the ignored dist-checks directory. Chrome is only needed for browser testing and export. Review the PDF page count and social cover after changing copy.

## How it works

- React 18 components in src/components render to HTML with React DOM and tsx in scripts/render.jsx. Each path becomes an HTML file under the disposable .site directory. Vite 7 bundles these entries and fingerprints CSS, scripts and local fonts. The browser loads no React runtime.
- src/main.js adds scrollspy, Escape handling and menu dismissal. Links, the mobile disclosure, project flows and skills work in plain HTML. CSS in src/styles/motion.css handles masked type, portrait parallax, scroll reveals and perspective. Reduced motion bypasses these effects. Unsupported scroll timelines fall back to the static composition.
- src/styles/tokens.css defines colors, fonts, spacing, container limits and timing. site.css owns shared layout, focus and print rules. cover.css and sections.css define individual layouts. The main compact breakpoint is 700px. Anton and Manrope Latin WOFF2 files come from Fontsource, with license copies in static.
- src/data/profile.js holds public contact, employment, credentials and skills. src/data/projects.js holds project slugs, editorial copy, repository paths, media keys and ordered flows. Keep the steps array aligned with flow. Review the explicit illustration in Work.jsx before adding a project without photos.
- Edit homepage narrative and the SVG cover in Home.jsx. Update SEO titles in scripts/render.jsx. Keep the employer, named client project and startup separate. Avoid attaching dates or production claims to unverified work.
- The supplied source photos and documents remain outside the published tree. Only static is copied as public files. The original public directory belongs to the previous implementation. Existing WebP derivatives are checked by the build tests. Raw originals are needed only for regeneration. Never copy a source résumé into static. Edit Resume.jsx and profile data, then use npm run export.
- Contact opens the visitor’s email client. The displayed address also supports copying. There is no form endpoint or data collection. To introduce a form later, verify the recipient and delivery first, add validation and spam controls, and test failures before removing the email link.

## SEO and deployment

Copy .env.example to .env.local for local configuration, or set SITE_URL in the hosting build environment. Supply the public HTTPS origin only, without a path. This is public configuration. Without it the build omits canonicals, absolute page URLs and sitemap.xml. It still produces robots.txt, relative sharing artwork, page titles, descriptions and JSON-LD. Rebuild after setting the origin and check /robots.txt and /sitemap.xml.

1. Use a static host with directory indexes and mount the site at the domain root. Netlify or Cloudflare Pages can serve this layout.
2. Install with npm ci, build with npm run build and publish **only dist**. Include the generated assets, public PDF and cover in the source checkout. Never publish the repository root.
3. Serve /404.html with HTTP 404 for unknown paths. Avoid SPA rewrites. On hosts supporting _headers, hashed bundles cache for a year and images revalidate after a day. On other hosts configure equivalent rules and revalidate HTML on every visit.
4. Check direct navigation to /work/scan-and-dine/ and /resume/, the download, keyboard navigation and the social preview at the final origin. Test real mobile devices and deployed performance after release.

## Evidence and limits

The newer résumé supersedes the earlier student biography. The SBI Card and Underrated summaries reflect supplied project context. The original team screenshots belong to the [earlier application](https://github.com/Sukh767/scan-and-dine). The [current workspace](https://github.com/Codenysk/scan-and-dine) informs the session design. The ordering and payment roadmap is labeled separately. The [appointment system](https://github.com/Sukh767/Healthcare_Appointment_Management_System) uses a conceptual schedule illustration. [ProShop](https://github.com/Sukh767/MERN-E-Commerce-Store) uses original storefront images.

Project links point to public repositories and can change. No live GitHub data or third-party demos are required. LinkedIn blocked automated verification of the existing profile URL. Confirm it manually before launch. A public site build excludes original PDFs, but Git history retains previously tracked source files. Review repository visibility separately before sharing the source.
