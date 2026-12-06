# Shared Datta Sable brand artwork

The header, mobile drawer and footer render the same outlined SVG artwork. The split D/S monogram is aligned to the combined wordmark/tagline height; its size was reduced twice following review. The accent dot and the monogram follow the current theme's teal color. Light mode uses dark ink; dark mode uses light ink and mint.

Lettering uses outlined Poppins SemiBold/Medium with a bold S cutout. There is no additional runtime font request or font-swap layout shift. Poppins is licensed under the SIL Open Font License; see public/fonts/typography/poppins-OFL.txt.

The geometry is stored in data/brand-artwork.json. scripts/generate-brand-assets.mjs regenerates the SVG/PNG exports and icons from that same geometry using the existing sharp dependency.

Assets in public/brand include transparent light/dark SVG masters and 2400px PNG exports. The adaptive favicon SVG follows the browser color scheme. The ICO fallback includes 16/32/48px frames, while touch and PWA icons use a pale tile for contrast. The favicon uses the same standalone mark, without the horizontal wordmark's sizing constraint.

Verified: TypeScript, targeted ESLint, all 294 regression tests, and ten viewport/theme checks at 320/375/768/1100/1440px. Header controls remain within the viewport; no serious/critical axe findings. Screenshots and raw results are in output/mission95-phase2/logo-browser.
