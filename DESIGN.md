# DESIGN.md — Optimum Auto Service Iași Demo

## Direction & Visual Rationale
2027 Warm Chalk (`#F5F2EB`) + Brushed Asphalt (`#121417`) & Gunmetal (`#1B1F24`) paired with Signal Copper (`#D94E1F`) caliper accents.
Strictly ZERO square/grid/blueprint background textures — depth relies on smooth radial workshop lighting, architectural hairline borders, and tactile mechanical SVG animations.

## Typography
- Display: `"Outfit Variable"`, sans-serif
- Body: `"Manrope Variable"`, sans-serif
- Tabular / Specs (`0769 205 957`, `08:30–17:30`, `5.0`, `CUI 47963864`): `"JetBrains Mono Variable"`, monospace
- Type scale floor: `12px` (`text-xs`), `14px` (`text-sm`), `16px` (`text-base`), `18px` (`text-lg`), `20px` (`text-xl`), `30px` (`text-3xl`), `36px` (`text-4xl`), `48px` (`text-5xl`). No arbitrary off-ramp font sizes below `12px`.

## Craft Floor
- Zero raw emojis; `lucide-react` and custom precision SVG mechanical components only.
- Zero ALL-CAPS eyebrows above headings, zero gradient text, zero neon glow, zero one-sided `border-l-4` bars.
- Strict single-row sticky header (`flex-nowrap`, `whitespace-nowrap`, `shrink-0`).
- Full `prefers-reduced-motion: reduce` support stopping brake rotor, timing gears, piston stroke, and marquee animations cleanly.
