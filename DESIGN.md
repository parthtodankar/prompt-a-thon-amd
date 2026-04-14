# NutriSmart App Design

## Overview & The Living Laboratory North Star

This design system moves away from the clinical, rigid structures of traditional medical apps and toward a "Living Laboratory"—a space that feels high-tech yet organic, editorial yet accessible. We reject the "boxed-in" layout of standard bootstrap-style grids. Instead, we embrace **Soft Minimalism** and **Organic Asymmetry**. 

The goal is to make the user feel like they are looking through a microscope into a clean, well-lit botanical garden. We achieve this through:
*   **Layered Translucency:** Using Glassmorphism to simulate depth without adding visual "weight."
*   **Tonal Definition:** Replacing harsh borders with subtle shifts in background values.
*   **Editorial Breath:** Utilizing extreme white space and exaggerated typographic scales to guide the eye, rather than using lines and dividers.

---

## Typography

We utilize two distinct voices: **Manrope** for "The Hero" (Display/Headlines) and **Inter** for "The Data" (Title/Body).

*   **Display (Manrope):** Large, bold, and authoritative. Use `display-lg` to `headline-sm` for daily summaries (e.g., "Good morning, Sarah") or calorie totals. The wide apertures of Manrope feel modern and welcoming.
*   **Body & Labels (Inter):** Highly legible and neutral. Use `body-md` for all nutritional data and `label-sm` for micro-stats. 
*   **Hierarchy Tip:** Pair a `headline-lg` value with a `label-md` (All Caps, letter-spaced) directly above it to create an editorial "Category" feel.

---

## Color Palette & Atmospheric Depth

Our palette is a sophisticated journey through greens, using light neutrals as a canvas.

### Core Colors
* **Primary:** `#006e2d`
* **On Primary:** `#e9ffe6`
* **Primary Container:** `#86f898`
* **On Primary Container:** `#005d25`

* **Secondary:** `#0d6d41`
* **On Secondary:** `#e7ffeb`
* **Secondary Container:** `#9ff5bd`
* **On Secondary Container:** `#005e36`

* **Tertiary ("The Warning"):** `#ba1d27`
* **On Tertiary:** `#fff7f6`
* **Tertiary Container:** `#f94d4e`
* **On Tertiary Container:** `#110000`

### Surface Layering Principles
Treat the UI as a physical stack of semi-transparent materials:
1.  **Base Layer:** `surface` `#f8faf9` – The infinite canvas.
2.  **Section Layer:** `surface-container-low` `#f0f4f3` – Large structural areas.
3.  **Action Layer:** `surface-container-lowest` `#ffffff` – High-priority cards and interactive elements.
4.  **Detail Layer:** `surface-container-high` `#e4e9e8` – Use sparingly for inset elements or secondary information.

### "No-Line" Rule
Designers are prohibited from using 1px solid borders for sectioning or containment. Boundaries must be established solely through background color shifts. For example, a `surface-container-low` section should sit on a `surface` background.

### Full Color Map
| Token | Color value |
|---|---|
| background | `#f8faf9` |
| on_background | `#2d3433` |
| surface | `#f8faf9` |
| on_surface | `#2d3433` |
| outline | `#757c7b` |
| outline_variant | `#acb3b2` |
| error | `#a73b21` |
| on_error | `#fff7f6` |
| error_container | `#fd795a` |
| on_error_container | `#6e1400` |

---

## Components

### Circular Progress Rings (Signature Component)
Instead of flat bars, use concentric rings.
*   **Stroke:** 8px to 12px.
*   **Color:** A gradient from `tertiary` (#ba1d27) to `primary` (#006e2d). 
*   **Background:** The "track" of the ring should be `surface-container-highest` at 40% opacity.

### Buttons
*   **Primary:** Gradient (Primary to Primary-Container), `full` roundedness, White text. No shadow.
*   **Secondary:** `surface-container-highest` background with `on-surface` text.
*   **Interaction:** On hover/tap, apply a subtle scale-down (98%) rather than a color change to mimic physical feedback.

### Input Fields
*   **Styling:** No bottom line, no box. Use a subtle `surface-container-low` background with `xl` (1.5rem) rounded corners. 
*   **Focus:** Transition the background to `surface-container-lowest` and add a 2px `primary` "Ghost Border" (20% opacity).

### Cards & Lists
*   **Constraint:** Zero dividers. 
*   **Separation:** Use `8px` of vertical white space between list items. If items are related, group them on a single `surface-container-low` platter with `xl` rounding.

---

## Elevation & Depth

We define "High-End" through **Tonal Layering** rather than structural lines.
*   **The Layering Principle:** Place a card with `surface-container-lowest` on a `surface-container` background.
*   **Ambient Shadows:** Use shadows only for elements that "float" over content (like Modals or Floating Action Buttons).  **Spec:** `box-shadow: 0 12px 32px -4px rgba(45, 52, 51, 0.06);`. The shadow color is a 6% tint of `on-surface`, never pure black.

---

## Do’s and Don’ts

### Do
*   **Do** use asymmetrical layouts for Hero sections.
*   **Do** use `surface-bright` for the main background to keep the app feeling "airy."
*   **Do** use high-contrast typography scales.

### Don't
*   **Don't** use a 1px #DDD border. Ever.
*   **Don't** use standard "drop shadows" with 20%+ opacity.
*   **Don't** clutter the screen. Hide secondary details.
*   **Don't** use sharp corners. Minimum roundedness is 0.5rem, but preference is 1.5rem.
