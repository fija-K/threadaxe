# Brand source of truth
Canonical folder: `threadAxe-brand-kit/` at repo root (Windows: `D:\threadaxe\threadAxe-brand-kit`).
Use the included existing kit, not prior website prototype. Fija's own visual layout/design is authoritative; no design is prescribed by the starter.
- Read kit README and guide PDF or HTML.
- `pnpm brand:sync` copies official logos/icons/social/fonts and CSS tokens into BOTH frontends. App dev/build/typecheck scripts also sync their own assets.
- Use `/brand/logos/threadaxe-horizontal-black.svg` or white variant depending on background; use other variants as provided. Keep original logo proportions.
- Use CSS vars from generated kit file, regular/bold bundled licensed fonts; generated files are ignored in git. If copy is missing, rerun sync. Do not manually edit generated files.
- Any brand identity change is coordinated with both owners before modifying the canonical folder. Do not invent alternatives or overwrite assets independently.
- The kit contains product concept reference images, not real SKU photographs. Production catalog media uploaded by admin via API/Cloudinary.
