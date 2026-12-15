# Asad Pasha Chaudhry — Software engineering portfolio

A responsive, static portfolio for Summer 2027 internship recruiting. Selected work includes Uthaan (a previous school pilot, not currently in active school use), production websites, C++ systems work, experience, athletics, and education.

## Stack and local setup

Semantic HTML, CSS, and vanilla JavaScript. No runtime packages, framework, remote fonts, or animation libraries. Node 22+ for build/check scripts; Python 3 for local preview.

```sh
npm run dev
# Open http://127.0.0.1:8080
npm run check
npm test
npm run build
```

`check` validates JavaScript syntax; this is not a TypeScript project and has no framework lint/typecheck step. `test` checks internal anchors, local links, unique IDs, resume signature, and essential content. `build` creates the deployable `dist/` directory using a fixed file allowlist. QA/development files are not published.

## Vercel deployment

1. Push this project to a GitHub repository.
2. In Vercel, choose **Add New → Project**, import that repository, and select **Other** as the framework.
3. Set Build Command to `npm run build` and Output Directory to `dist` (also specified in `vercel.json`). No package installation is needed; leave Install Command empty or set it to `npm install`.
4. Set production environment variable `SITE_URL` to the exact final HTTPS origin, such as `https://your-project.vercel.app`, without a path. If omitted, Vercel's `VERCEL_PROJECT_PRODUCTION_URL` is used when available.
5. Click **Deploy**. If the final domain was unknown when building, set `SITE_URL` after the first deployment and redeploy.
6. Verify `/`, `/Asad-Pasha-Chaudhry-Resume.pdf`, `/assets/social-card.png`, `/robots.txt`, and `/sitemap.xml` on the deployed origin.

The build generates an absolute canonical URL, OpenGraph URL/image, Twitter image, and sitemap only when a production URL is available. It never invents a portfolio domain. Local builds without one log a notice and omit canonical/sitemap. Preview builds refer to the configured production URL.

For a configured local production build:

```sh
SITE_URL=https://your-project.vercel.app npm run build
python3 -m http.server 8081 --directory dist
```

Nothing has been deployed by this implementation.

## Content and assets

- Resume: `Asad-Pasha-Chaudhry-Resume.pdf` at repository root. Existing PDF retained and linked in navigation, hero, and contact. Replace this exact file when updating it.
- Project/contact URLs: ordinary links in `index.html`. HPS links to its live website and public repository. Uthaan is described as a previous pilot rather than linked as an active product. No JAFA URL or individual C++ repository URL was supplied, so none is fabricated. The GitHub link is explicitly a profile link.
- Social card: `assets/social-card.png`, 1200 × 630. Favicon: `assets/favicon.svg`.
- The Uthaan diagram is explicitly conceptual architecture, not a screenshot. Other diagrams illustrate algorithms, not measured performance.
- To configure a new public portfolio URL, change `SITE_URL` and rebuild; do not change the project URLs.

## 21st.dev integration and attribution

Searched the connected 21st.dev catalog for hero/navigation, bento layouts, spotlight interactions, scroll reveals, timelines, and CTAs. Retrieved and adapted:

- [Bento Grid Hero / Bento02 by ln-dev7](https://21st.dev/@ln-dev7/components/bento-02): wide feature tile and subordinate two-column tiles. Rebuilt in semantic HTML/CSS as a larger Uthaan case study, full-width studio card, and paired systems cards. Custom spacing, typography, green/charcoal palette, conceptual diagrams, and mobile stacking.
- [Spotlight Card by preetsuthar17](https://21st.dev/@preetsuthar17/components/spotlight-card): pointer-relative position and fading spotlight. Ported to vanilla JS/CSS, using a restrained green radial layer, requestAnimationFrame batching, focus-within feedback, and no effect on touch or reduced-motion devices.

No React/shadcn/Tailwind dependencies were installed. The trajectory, navigation, timeline, and transform-only entrance utilities are original native implementations. Cinematic video heroes, full-screen navigation, blur-heavy reveals, and GSAP/magnetic footers were evaluated and excluded because they distracted from content or added unnecessary dependencies.

## Accessibility and performance

Visible content with JavaScript disabled; skip link; semantic landmarks; explicit focus outlines; native links; always-available mobile navigation; reduced-motion support. Motion uses transform/opacity or a one-time decorative SVG stroke. No scroll-jacking or essential information hidden behind interaction. System fonts eliminate font requests and font swaps. Browser downloads only HTML, CSS, JS, and favicon for the page; resume loads on demand.

See `qa/RESULTS.md` for actual verification and limitations. Before publishing this recruiting refresh, replace the bundled resume with a reviewed, accurate version, review the social-card image for outdated usage claims, and run the full local build and checks. The resume and social-card binaries have not been changed by this text-only update.
