---
name: Lantern Glow
colors:
  surface: '#fff8f1'
  surface-dim: '#e4d9c5'
  surface-bright: '#fff8f1'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fef2de'
  surface-container: '#f8edd8'
  surface-container-high: '#f2e7d3'
  surface-container-highest: '#ece1cd'
  on-surface: '#201b0f'
  on-surface-variant: '#514535'
  inverse-surface: '#363022'
  inverse-on-surface: '#fbefdb'
  outline: '#847563'
  outline-variant: '#d6c4af'
  surface-tint: '#835500'
  primary: '#835500'
  on-primary: '#ffffff'
  primary-container: '#ffb547'
  on-primary-container: '#704800'
  inverse-primary: '#ffb955'
  secondary: '#595d73'
  on-secondary: '#ffffff'
  secondary-container: '#dee1fc'
  on-secondary-container: '#60637a'
  tertiary: '#006b5a'
  on-tertiary: '#ffffff'
  tertiary-container: '#52d8bb'
  on-tertiary-container: '#005b4c'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffddb4'
  primary-fixed-dim: '#ffb955'
  on-primary-fixed: '#291800'
  on-primary-fixed-variant: '#633f00'
  secondary-fixed: '#dee1fc'
  secondary-fixed-dim: '#c2c5df'
  on-secondary-fixed: '#161a2e'
  on-secondary-fixed-variant: '#42465b'
  tertiary-fixed: '#76f8da'
  tertiary-fixed-dim: '#56dcbf'
  on-tertiary-fixed: '#00201a'
  on-tertiary-fixed-variant: '#005143'
  background: '#fff8f1'
  on-background: '#201b0f'
  surface-variant: '#ece1cd'
typography:
  display-lg:
    fontFamily: Epilogue
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
  display-lg-mobile:
    fontFamily: Epilogue
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
  headline-lg:
    fontFamily: Epilogue
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Epilogue
    fontSize: 26px
    fontWeight: '600'
    lineHeight: 34px
  headline-md:
    fontFamily: Epilogue
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Epilogue
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  title-md:
    fontFamily: Epilogue
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system is built for a campus lost-and-found ecosystem that transforms the stressful, frantic experience of losing an essential item into an intuitive, communal recovery effort. The aesthetic balances collegiate trust with human warmth.

### Visual Character
- **Atmospheric Depth:** Deep midnight-ink tones evoke quiet reliability and late-night study halls, grounded by a paper-like warm cream canvas.
- **The Lantern Metaphor:** Radiant amber acts as a guiding signal—illuminating interactive paths, high-priority notifications, and matches.
- **Status Immediacy:** Functional coral and mint chromatic cues split search states into unmistakable "Lost" vs. "Found" lanes, eliminating friction in high-anxiety moments.
- **Style Blend:** Modern tactile minimalism combined with soft ambient illumination, crisp warm borders, and refined modern typography.

## Colors

The color architecture enforces functional clarity, strict accessibility standards, and thematic warmth.

### Palette Architecture
- **Primary (Lantern Amber):** `#FFB547` (Base), `#E8960F` (Hover/Active), `#FFE9C2` (Muted Container). Reserved for primary actions, matches, and luminous accents. Text on `#FFB547` must strictly be `#14182B` (Ink Navy), never white.
- **Secondary (Midnight Ink):** `#14182B` (Deep Navy), `#1F2540` (Surface Navy/Elevated). Used for typography, structural framing, high-contrast headers, and grounded navigation bars.
- **Semantic Lanes (Lost & Found):**
  - **Lost (Coral):** `#FF6B5E` (Badge Text & Border), `#FFE8E5` (Container Fill).
  - **Found (Mint):** `#1FB59A` (Badge Text & Border), `#DDF6F0` (Container Fill).
- **Canvas & Neutrals:**
  - **Background Canvas:** `#FFFAF1` (Warm Cream).
  - **Component Surface:** `#FFFFFF` (Pure White).
  - **Structural Border:** `#EADFCB` (Warm Border).
  - **Subdued Text:** `#5C6479` (Slate Ink on light surfaces).

## Typography

Typography establishes an editorial yet pragmatic rhythm. The system pairs Epilogue for expressive, structured headings with Inter for utilitarian clarity in long descriptions, metadata, and form controls.

### Hierarchy Guidelines
- **Headings (Epilogue):** Set in weights 600 and 700 with tightened letter-spacing (-0.02em to -0.01em) to project intent and confidence.
- **Body & Data (Inter):** Regular (400) for item descriptions and medium (500/600) for timestamps, locations, and meta badges.
- **Status Labels:** Inter Bold/Semi-bold in uppercase with +0.04em tracking for instant legibility in compact tag formats.

## Layout & Spacing

The layout is built on an adaptive 12-column grid anchored on a warm cream canvas (`#FFFAF1`).

### Grid Specifications
- **Desktop (≥ 1024px):** 12-column fluid grid, `2rem` outer margins, `1.5rem` gutters. Maximum content width: `1200px`.
- **Tablet (768px – 1023px):** 8-column grid, `1.5rem` outer margins, `1.25rem` gutters.
- **Mobile (< 768px):** 4-column layout, `1rem` outer margins, `1rem` gutters. Filter bars reflow into bottom sheets or horizontal scrolling tag rails.

### Spacing Tokens
- `space-xs` (4px): Icon-to-text gaps, badge inner padding.
- `space-sm` (8px): Form input inner paddings, list item separation.
- `space-md` (16px): Card standard internal padding, default cluster spacing.
- `space-lg` (24px): Card layout padding, section grouping.
- `space-xl` (40px): Major section separation and page layout offsets.

## Elevation & Depth

Visual hierarchy uses physical card boundaries backed by luminous warmth rather than conventional cold grey dropshadows.

### Surface Tiers
- **Base Canvas:** `#FFFAF1` (Warm Cream), totally flat.
- **Surface Layer (Cards, Sheets):** `#FFFFFF` framed by a 1px solid `#EADFCB` border.
- **Elevated Interactive Layer:** `#FFFFFF` combined with a subtle warm drop: `0px 4px 12px rgba(20, 24, 43, 0.04), 0px 1px 2px rgba(20, 24, 43, 0.02)`.
- **The Lantern Glow Effect:** Used for primary hover states, active matching items, or focal alert banners: `0px 8px 24px -4px rgba(255, 181, 71, 0.35)`.
- **Modal & Backdrop Overlays:** Deep Midnight Ink tint (`#14182B` with 60% opacity) coupled with `backdrop-filter: blur(6px)`.

## Shapes

The interface balances welcoming curves with campus-grade efficiency.

### Boundary Definitions
- **Item Cards & Modals:** Standardized strictly at `16px` (`rounded-lg` under roundedness tier 2) to maintain a soft, friendly silhouette.
- **Buttons & Inputs:** `8px` (`rounded-md`) for structured, crisp form utility.
- **Pills, Badges & Chips:** Fully pill-shaped (`9999px`) to emphasize category tags and status labels without competing with card geometry.
- **Avatars & Image Thumbs:** Consistent `12px` corner rounding for uploaded images of lost gear.

## Components

### Buttons
- **Primary (Lantern Glow):**
  - Background: `#FFB547` (Amber).
  - Text: `#14182B` (Ink Navy, weight 600).
  - Hover: `#E8960F` with shadow `0px 6px 20px rgba(255, 181, 71, 0.4)`.
  - Invariant: Never place white text on this button.
- **Secondary (Midnight Solid):**
  - Background: `#14182B`.
  - Text: `#FFFFFF`.
  - Hover: `#1F2540`.
- **Tertiary (Outlined):**
  - Background: Transparent; 1px border `#EADFCB`.
  - Text: `#14182B`.
  - Hover: `#FFFAF1`.

### Status Badges & Chips
- **Lost Badge:**
  - Background: `#FFE8E5`.
  - Border: 1px solid `#FF6B5E`.
  - Text: `#FF6B5E` (Inter SemiBold, Uppercase, 11px).
- **Found Badge:**
  - Background: `#DDF6F0`.
  - Border: 1px solid `#1FB59A`.
  - Text: `#1FB59A` (Inter SemiBold, Uppercase, 11px).
- **Filter Chips:**
  - Default: White background, 1px `#EADFCB` border, `#14182B` text.
  - Active: `#14182B` background, `#FFFFFF` text.

### Cards (Lost/Found Item Cards)
- **Container:** Pure `#FFFFFF` background, 1px solid `#EADFCB` border, `16px` border-radius.
- **Content Hierarchy:** Fixed-height image container (12px inner radius), followed by category pill, bold title, location pin with timestamp, and resolution state.
- **Hover Interaction:** Subtle upward translate (-2px) with `0px 8px 24px rgba(20, 24, 43, 0.06)` elevation.

### Form Inputs & Controls
- **Input Fields:** `#FFFFFF` background, 1px solid `#EADFCB` border, `8px` border-radius, `14px` text.
- **Focus State:** 1px border `#E8960F`, outline 3px solid `#FFE9C2`.
- **Checkboxes & Radios:** Unchecked border `#EADFCB`; checked fill `#14182B` with pure white indicator icon.

### Match Notification Banner
- **Container:** Dual gradient transition from `#FFE9C2` to `#FFFAF1`, enclosed in a 1px border styled with `#FFB547`.
- **Icon Accent:** Deep amber lantern icon with the ambient glow token applied.