# Verification — September 17, 2026

## Executed

- Ran the original site at http://127.0.0.1:8080 and captured its original desktop appearance before editing.
- Ran the redesign in Chromium via the locally available Playwright installation.
- Reviewed full-page screenshots at 1440, 1024, and 390 pixels; tested layout at 768 and 320 pixels as well.
- No horizontal overflow at any of these widths.
- No JavaScript exceptions or browser console errors in the initial multi-width interaction pass.
- axe-core 4.10.3 WCAG 2 A/AA and WCAG 2.1 AA audit: zero violations at 1440, 1024, 768, 390, and 320 after fixing decorative code-text contrast.
- Keyboard: first Tab reaches visible skip link; Enter targets #main. Native anchors retain normal tab order and visible focus styles.
- Emulated reduced motion: trajectory animation computed as `none`; CSS also disables transitions and entrance animation. Essential content never depends on motion.
- JavaScript-disabled browser: Uthaan and navigation remain visible and usable.
- Resume: HTTP 200 and PDF signature verified. Existing file retained.
- Uthaan, HPS Lahore, and GitHub: HTTP 200. LinkedIn: HTTP 999 (automated access blocked); supplied URL retained, manual confirmation needed.
- `npm run check`: passed JavaScript syntax validation. No separate lint engine or TypeScript compiler applies to this dependency-free static site.
- `npm test`: passed internal anchors, unique IDs, local asset links, one h1, PDF signature, essential content.
- `npm run build`: passed. Also verified a configured build creates canonical and social URLs plus parseable XML sitemap. Test domain removed by rebuilding without configuration afterward.

## Visual polish

Warm neutral/green theme, prominent name, trajectory graphic, distinct Uthaan feature, systems illustrations, compact experience, athletics/leadership cards. At 390 pixels, navigation remains available, project content stacks, and hero buttons/social links use a two-column touch layout. Decorative chart labels are suppressed on mobile to avoid visual overlap.

Screenshots: `desktop-1440.png`, `desktop-1024.png`, and `mobile-390.png`. These are development artifacts, excluded from the production build.

## Performance and limits

No runtime dependencies, external fonts, third-party scripts, video, or image downloads required to render the page. Main HTML/CSS/JS total approximately 39 KB uncompressed. Social image is separate, ~41 KB; resume loads only when opened. Motion is brief; pointer work is frame-batched and disabled for coarse pointers/reduced motion.

No Lighthouse score, field Core Web Vitals, Safari/Firefox test, or full assistive-technology certification is claimed. Automated accessibility checks supplement, not replace, human review. No deployment was performed. Set the production URL and check deployed social metadata before using the URL on applications.
