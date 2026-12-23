# Portfolio design system

## Current rules for the homepage and case studies

Use the Onboarding page as the reference for shared case-study components. These rules apply to the homepage, Onboarding, Retention, and Hamta. Later entries record individual decisions and earlier iterations.

### Typography

- Use local Vaseline Extra Regular for display headings and local Be Vietnam Pro for body text, smaller headings, navigation, and controls.
- Body text starts at 16px with 24px line height and Regular (400) weight. Use 14px Regular for button labels, navigation, and compact metadata. The mobile labels under the “Where I studied.” logos use 12px Regular with 16px line height.
- Use a two-step difference when contrasting font weights. Pair 400 with Semibold (600) for emphasis, active tabs, and the About profile name. Load the actual Semibold face wherever it is used.
- Use the type scale of 14, 16, 18, 20, 24, 28, 30, 32, 36, 48, 60, and 72px. Above 72px, use multiples of 4px or 8px. Change text sizes at breakpoints. Mobile project-card titles use 28px. Case-study hero titles use 36px on phones and 60px on wide desktops. Boxed case-study chapter headings use 32px on phones and 36px on desktop.
- Aim for roughly 45–75 characters per line in paragraphs. Cap long reading columns at about 68ch and let narrower cards and phone layouts wrap sooner.

### Spacing and sizing

- Use the 4px grid for margins, padding, gaps, and recurring component dimensions. Prefer an 8px rhythm for larger spacing. The established values are 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 72, 80, 96, and 120px.
- Group related items with smaller gaps and give separate groups more space. Keep the 16px mobile page gutter and the 24px mobile gap from “Where I studied.” to the logos.
- Let illustrations and their proportions determine their own dimensions. Borders, optical alignment, and visually hidden utilities can also use values outside the grid.

### Corners, borders, and color

- Use 4px corners for standard buttons at rest and 8px for standard cards, disclosures, and framed excerpts. Use square corners for boxed titles and comic panels, pills for mobile chapter tabs, and circles for study badges. Preserve the approved corner treatments for popovers, button transitions, and device mockups.
- Use a 1px ink outline for standard outlined surfaces. Preserve the original stroke weights and shapes inside illustrations and product screenshots.
- Use orange `#D96835` for brand sections, ink `#111111` for text and dark surfaces, cream `#F3EEE3` for reading areas, and pure white `#FFFFFF` for boxed titles and project-card copy panels. Use project-specific tints for artwork and callouts.

### Shared components

- Use shared styles for the navigation, footer, buttons, and case-study tabs so their label alignment and interaction states match across pages. Keep keyboard focus visible, define touch behavior alongside desktop hover, and respect reduced motion.
