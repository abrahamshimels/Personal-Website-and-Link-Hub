# Visual design and interaction

The assignment requires usable P1 components. The palette, decorative imagery, sunset motion, and theme switch are design choices. Public content is at `/`; protected editing and reports are under `/admin`.

## Palette and type

| Role | Light | Dark | Use |
|---|---|---|---|
| Background | `#f8f7fc` | `#11162d` | Quiet page canvas |
| Surface | `#ffffff` | `#1d2443` | Cards, forms, navigation |
| Ink | `#1c2144` | `#f5f5ff` | Body text and headings |
| Muted text | `#525a7d` | `#c8cbe5` | Supporting copy |
| Action | `#353fa7` | `#c9ceff` | Primary buttons and links |
| Amber | `#d66c25` | `#ffbb73` | Small accents and the sun motif |

This changes the previous teal identity to ink blue, periwinkle, lavender, and warm amber. Georgia gives editorial headings a distinct voice; Segoe UI and system sans-serif keep forms and data easy to scan. No external font download is required. A narrow content width, generous section spacing, and a restrained card radius create hierarchy without adding excessive copy.

Calculated contrast ratios for the core pairs: light body 14.59:1, light muted 6.74:1, light primary button 8.68:1, dark body 16.48:1, dark muted 9.48:1, and dark primary button 11.63:1. This covers those exact colors, not every image and UI state. The [W3C WCAG 2.2 contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) calls for at least 4.5:1 for ordinary text and 3:1 for large text.

## Imagery

`src/assets/` contains five fictional decorative images: one sunset landscape and four project visuals. The local JPEGs are about 73–151 KB each. The hero loads eagerly; project images load lazily. A project without one of the bundled cover choices gets a simple numbered gradient instead of a broken image. Alt text is empty because the project name and description carry the information; the images add mood rather than facts. The admin form selects only bundled covers, so arbitrary asset paths cannot be submitted through that field.

## Sunset scroll

The hero image is a still landscape. A separate CSS sun and dusk layer move as the visitor scrolls; at roughly halfway down the page, the surrounding surfaces transition from day to night. A manual light/dark choice always takes precedence. On coarse-pointer, reduced-motion, data-saving, or low-power devices, the sunset layers stay still and the image remains visible. The scroll listener is passive and schedules at most one `requestAnimationFrame` update, changing only `transform` and `opacity` during the frame. This is a design for smooth motion, not a measured 60 fps guarantee. See [MDN on reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion) and [MDN animation performance guidance](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/CSS).

## UX rules

1. Public content follows a short path: owner → selected work → experience → links → contact. The first sentence of the editable biography appears in the hero; the full biography appears in About.
2. The admin area groups editing by task and keeps role restrictions enforced server-side. Form labels remain visible, focus states are strong, and a skip link supports keyboard navigation.
3. Link visibility is enforced by both the public list and the redirect route. Reports use the same filtered rows for the chart, details, and XLSX export.
4. Motion never carries essential information. The site remains readable when JavaScript is disabled, project images are unavailable, or reduced motion is selected.

Native Chrome was checked on 15 December 2026 at desktop and narrow window widths. The public hero, project cards, light theme, admin overview, link manager, and report page were visually inspected and captured in `evidence/screenshots/`. The narrow-window capture is a browser window, not a hardware mobile-device test. Actual frame rate and the fallback on a slow phone remain unmeasured. Students should review the layout and motion on their own devices before submission.
