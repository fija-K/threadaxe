# ThreadAxe Brand Kit • v1.0
**Cut through the ordinary.** | 25 December 2026

This is the shared brand system for the ThreadAxe storefront and its commerce admin.
The infinity-blade artwork and wordmark are traced from the previously created refined logo; inspect fine detail and confirm with your print vendor before production. Design decisions such as typography, palette, tagline usage and UI rules are proposed for team approval.

## Quick start (Fija + Ahaitsham)
1. Read the PDF and open `guide/brand-guide.html` locally for the visual system.
2. Copy `assets/logos`, `assets/icons`, and `assets/social` into `public/brand/` in both Next.js apps (or your shared asset package).
3. Import `development/tokens.css` in the global stylesheet of both apps. Use `tailwind-v4.css` with Tailwind v4 or merge the v3 config extension, not both.
4. Use the provided logo component, font example, Next metadata example and manifest. Copy favicon.ico to public/ and manifest.webmanifest to public/.
5. Keep brand assets and tokens in one versioned workspace package or repository; the admin and storefront should not independently redefine them.

## Asset map
- Logos: stacked primary, horizontal for navigation, emblem, and wordmark. Each has black/white outlined SVG and transparent PNG.
- Icons: favicon SVG/ICO, apple touch, 192/512 PWA, maskable icon.
- Social: avatar and 1200×630 Open Graph image.
- Development: token JSON/CSS, Tailwind v3/v4 examples, React logo, Next font/metadata setup, manifest.
- Reference: original refined logo and apparel image used for design direction.
- Guide: visual brand standards, storefront/admin rules, content and packaging notes.

## Ownership & consistency
- Use SVG for browsers and print prototypes; PNG for systems that cannot accept SVG.
- Never stretch the logo, add outlines or shadows, or type the wordmark manually.
- Do not use a generated apparel mockup as the actual product photo; photograph real inventory before publication.
- All UI prices, stock and order status must come from backend data, not mockups.
- RGB colors are digital values; supplier must proof physical ink/fabric and request CMYK conversion.
- No trademark clearance or commercial print proof performed.

## Font options
Use Next font setup for variable weights, or copy the included SIL Open Font License static regular/bold fonts into `public/brand/fonts/` and import `development/local-fonts.css`. Both font families have license text in their respective asset folders.
