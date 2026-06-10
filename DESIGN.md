# 🎨 Design System & Visual Guidelines: LUMINA

LUMINA utilizes a high-end, premium design system inspired by minimalist aesthetic guidelines. This document outlines color tokens, typography scales, layout ergonomics, and motion parameters.

---

## 1. Color System (Tailwind CSS v4 Tokens)

The theme colors are declared inside [globals.css](file:///c:/Users/cooolbite/Desktop/luminiaaa/luminiaa/app/globals.css) under the `@theme` directive:

| Token Name | Hex Code | Utility / Usage |
| :--- | :--- | :--- |
| `--color-primary` | `#004e9f` | Standard blue accent for branding buttons and active lines |
| `--color-primary-focus`| `#0071e3` | Active hover accent for primary links and buttons |
| `--color-primary-on-dark`| `#2997ff` | High-contrast blue accent on black headers/footers |
| `--color-surface-background`| `#f9f9f9` | Primary viewport background color |
| `--color-on-surface` | `#1a1c1c` | General typography / dark grey-black text |
| `--color-ink-muted` | `#7a7a7a` | Supporting text / secondary info descriptors |
| `--color-hairline` | `#e0e0e0` | Minimal borders / grid lines |
| `--color-error` | `#ba1a1a` | Alert tags, suspended users, destructive buttons |

---

## 2. Typography & Font Hierarchy

* **Core Font Face**: **Inter** (loaded via Google Fonts CDN in [globals.css](file:///c:/Users/cooolbite/Desktop/luminiaaa/luminiaa/app/globals.css)).
* **System Hierarchy**:
  * **Brand Mark**: `tracking-[0.25em] md:tracking-[0.35em] font-black uppercase`
  * **Headers**: `font-sans text-4xl md:text-5xl font-semibold tracking-tight`
  * **Labels**: `font-semibold text-xs uppercase tracking-widest text-ink-muted`
  * **Details**: `font-mono text-xs font-semibold`

---

## 3. UI Patterns & Layout Ergonomics

* **Active Scale Interaction**: Apply the `.active-scale` utility class to all interactive buttons to yield a soft tactile scale animation on mouse click:
  ```css
  &:active {
    transform: scale(0.95);
  }
  ```
* **Card Elevation**: Use the custom `.product-shadow` utility on showcase layouts to create depth:
  ```css
  box-shadow: rgba(0, 0, 0, 0.22) 3px 5px 30px 0;
  ```
* **Interactive Tilt customizer viewport**: Realized through dynamic mouse-movement calculation in `ConfigureView.tsx`. Rotates the product matrix by up to 12 degrees relative to pointer coordinates.
