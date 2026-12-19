# Portfolio review

Reviewed local main at `89fa8a0` on 19 December 2026. The React 18 and Vite 5 app builds successfully. Keep the current stack and prioritize the project showcase. It contains an inert action, excludes keyboard users from project selection and loads several large screenshots together.

## Verification

| Check | Result |
| --- | --- |
| Locked install | Node 22.24.0, 500 packages installed with lifecycle scripts and audit disabled |
| npm run build | Passed. Output occupies 9.7 MiB on disk. JS is 143.66 kB gzip and CSS is 8.45 kB gzip |
| npm run lint | Failed with 89 errors and 2 warnings |
| Automated tests | No test script or tracked test suite found |
| Git | Removed origin locally and confirmed git remote -v returned no entries. Local main has no upstream |

This review covers source, configuration, dependencies, built assets and repository structure. Browser behavior, live links, résumé content, deployment and Getform delivery remain unverified. No external messages were sent. Build sizes exclude third-party requests and do not measure actual page traffic.

## First changes

| Priority | Evidence | Change and acceptance check |
| --- | --- | --- |
| High | src/component/ProjectShowcase.jsx around line 285 renders Case Study without a handler or link | Add a real project-specific destination or hide the action until content exists. Check all three featured projects. |
| High | ProjectShowcase.jsx lines 60–71 use a clickable div | Use native buttons with visible focus and selected state. Verify Tab, Enter and Space work for each project. |
| High | ProjectShowcase.jsx lines 111–142 mount all six Scan&Dine images immediately. Their combined size is 4.82 MB, including one 1.79 MB PNG | Export responsive WebP or AVIF variants. Defer the gallery until near the viewport and load the selected image first. Check the network waterfall on a cold mobile load and confirm screenshot text remains legible. |
| Medium | The carousel advances every five seconds and retains its index across project changes | Add pause and resume, respect reduced motion, hide inactive images from assistive technology and reset to the first slide on selection. Verify switching from slide six. |
| Medium | src/component/scrollup/ScrollUp.jsx defines a listener inside an uncalled function. Both CSS states have the same bottom offset and the icon selector differs from the markup | Use an effect with cleanup, a named control and distinct visibility states. Verify it appears past 560px and returns focus to the top. |
| Medium | src/App.jsx disables Navbar. Section names vary in case and several sections lack targets | Give major sections stable IDs and add compact navigation. Verify every anchor on mobile and desktop before enabling the existing navbar. |

## Maintenance and content

- Fix lint in batches. Address 12 invalid JSX properties and 27 unused declarations first. Then handle 41 prop validation errors and nine unescaped entities. Review the carousel effect dependency and split the theme hook from the provider for Fast Refresh. Require clean lint and build in CI.
- Consolidate the 11 entries in PortFolio.jsx and three featured entries in ProjectShowcase.jsx into one data file. Use shared IDs for filters, demos, source links and screenshots. Check the Nexify hostname spelling against the actual deployment before editing it.
- Review unused packages including both particle integrations, MUI, next-themes and react-player. No matching imports were found in src. Remove confirmed leftovers and regenerate the lockfile. Repeat a clean install and build. Package cleanup primarily reduces installation work.
- In About/About.jsx, limit mouse tracking to the visible section and avoid updating the full component on every pointer move. Profile before and after. In DarkModeContext.jsx, handle malformed or unavailable local storage and test reloads in both themes.
- In Contact.jsx, make the Getform endpoint configurable across deployments. Test validation, failed requests, retries and successful reset with a mocked endpoint. Confirm the intended inbox before a live test.
- Replace the generic title in index.html with the owner's name and role. Add a description and social preview metadata. Verify the résumé download and external icons. Add the canonical URL once the deployment domain is known.
- Replace the template README with setup, scripts, project editing instructions and deployment notes. Decide whether Experience and Certifications should appear before removing inactive code.

## Suggested delivery order

1. Fix showcase actions, keyboard access, navigation and scroll behavior. Add interaction tests.
2. Optimize screenshots and motion. Compare mobile load and keyboard behavior at 360px, 768px and desktop widths in both themes.
3. Consolidate data, resolve lint, trim dependencies and add CI. Document hosting and verify the production preview before publishing.

The new Git URL is pending. Adding origin will configure the local repository. Publishing and setting an upstream are separate steps.
