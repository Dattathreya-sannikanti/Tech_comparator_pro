# Redesign Dashboard UI

## Goal
Provide a clean, premium dashboard where **all cards have the same size**, device details are fully visible, images have a sharp “scissor‑cut” corner style, and the overall theme uses a modern dark‑mode glass‑morphism with an attractive background.

## User Review Required
> [!IMPORTANT]
> Please confirm the following before we proceed:
> - **Background**: solid dark color, subtle animated gradient, or custom image?
> - **Card layout**: uniform size (e.g., 3 columns on large screens) with consistent spacing.
> - **Image shape**: scissor‑cut corners using `clip-path` (provide bevel size).
> - **Theme details**: accent colors, font (Inter), any additional micro‑animations.

## Open Questions
> [!WARNING]
> - Do you want a background image (provide path) or keep a gradient?
> - Should the compare‑tray be repositioned or restyled?
> - Any specific color palette (e.g., purple‑blue) you prefer?

## Proposed Changes
---
### Global Styles (`src/index.css`)
- Replace current gradient with **chosen background** (solid dark or new gradient).
- Add CSS variables for **accent colors** and **font family** (Inter from Google Fonts).
- Define a `.scissor-image` class using `clip-path: polygon(5% 0%, 95% 0%, 100% 5%, 100% 95%, 95% 100%, 5% 100%, 0% 95%, 0% 5%);` for the beveled effect.
- Update `.bento-card`:
  - Fixed width via `aspect-ratio: 3/4`.
  - Glass‑morphism: `background: rgba(15,23,42,0.6); backdrop-filter: blur(20px);`.
  - Uniform hover: subtle glow and scale.
- Ensure all text uses **Inter** and appropriate contrast.

---
### Dashboard Component (`src/pages/Dashboard/index.jsx`)
- Remove any `isFeatured` logic; set a **uniform column span**: `sm:col-span-6 lg:col-span-4` (3 cards per row on large screens).
- Apply the new `.scissor-image` class to the `<img>` element.
- Expand the spec area to show more details (e.g., display full specs object or selected key specs) without truncation.
- Adjust the compare‑tray styling to match the new theme (transparent background, border‑accent).
- Add a **fallback placeholder** with the same scissor‑cut style when an image is missing.

---
### UI Enhancements
- Micro‑animations: cards fade‑in on mount, hover lift (`translateY(-8px) scale(1.02)`).
- Buttons use accent colors with smooth transition.
- Ensure accessibility: sufficient color contrast, focus outlines.

## Verification Plan
### Automated
- Run `npm run dev` to ensure the app builds.
- Check that the dashboard renders without console errors.
- Snapshot test the component layout.

### Manual
- Open the dashboard in a browser.
- Verify that **all cards are the same size** and details are fully readable.
- Confirm images have the **scissor‑cut corners**.
- Ensure the **background** matches the selected style.
- Test the compare flow: select two devices, click “Enter Arena”.
- Check responsiveness on mobile and desktop.

Once you approve the plan and answer the open questions, I will apply the changes.
