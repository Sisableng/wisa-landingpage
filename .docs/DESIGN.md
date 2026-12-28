# DESIGN.md — Monochrome Editorial Design System

## 1. Design Philosophy

Create a premium, award-worthy landing page inspired by the visual quality and creative direction of Awwwards-recognized websites.

The design should feel:

- Bold, expressive, and visually distinctive.
- Minimalist without feeling empty or generic.
- Editorial, artistic, and intentionally composed.
- Premium through typography, composition, contrast, and detail.
- Interactive, immersive, and responsive.

### Core Art Direction

**Monochromatic Editorial Brutalism**

Combine:

- Swiss editorial design.
- Contemporary digital brutalism.
- Minimalist architecture.
- Experimental typography.
- Asymmetric compositions.
- Oversized headlines.
- Generous negative space.
- Subtle motion and interactive details.

The website must feel art-directed rather than assembled from generic UI components.

Avoid conventional SaaS landing page aesthetics.

---

## 2. Technology Stack

- Framework: React.
- Build tool: Vite.
- Language: TypeScript.
- Styling: Tailwind CSS.
- Icons: Lucide React.
- Animation: Framer Motion / Motion or native CSS animations.
- Typography: Google Fonts or locally hosted fonts.

### Implementation Rules

- Use functional React components.
- Keep components reusable and maintainable.
- Use semantic HTML elements.
- Use Tailwind utility classes for styling.
- Avoid unnecessary dependencies.
- Avoid excessive abstraction.
- Keep animations performant.
- Ensure all interactive elements have meaningful functionality.
- Use CSS variables only when they improve design token consistency.

Do not introduce another framework or styling system.

---

## 3. Color System

### Philosophy

Strictly monochromatic.

Black and white are the foundational colors. Neutral shades are allowed exclusively for subtle contrast, borders, secondary text, and surface separation.

There is NO primary color, accent color, brand color, or colorful gradient.

Use Tailwind's built-in color palette.

### Approved Palette

| Token      | Tailwind Class | Usage                       |
| ---------- | -------------- | --------------------------- |
| Pure Black | `black`        | Primary dark backgrounds    |
| Pure White | `white`        | Primary light backgrounds   |
| Near Black | `neutral-950`  | Dark surfaces               |
| Dark Gray  | `neutral-900`  | Secondary dark surfaces     |
| Mid Gray   | `neutral-500`  | Secondary text              |
| Light Gray | `neutral-200`  | Borders and dividers        |
| Off White  | `neutral-100`  | Subtle background variation |
| Soft White | `stone-50`     | Editorial surfaces          |

### Color Usage

- Primary background: `bg-white` or `bg-black`.
- Primary text: `text-black` or `text-white`.
- Secondary text: `text-neutral-500`.
- Borders: `border-neutral-200` or `border-neutral-800`.
- Muted surfaces: `bg-neutral-100` or `bg-neutral-950`.
- Hover states: Invert black and white where appropriate.

### Strict Restrictions

- No blue, purple, green, red, orange, or other accent colors.
- No colorful gradients.
- No colored glows.
- No colorful shadows.
- No arbitrary accent colors.
- No default primary button color from UI libraries.

Maintain strong contrast throughout the entire experience.

---

## 4. Typography System

Typography is one of the most important visual elements.

Use expressive typography to establish hierarchy, personality, and visual rhythm.

### Font Direction

Recommended pairing:

**Primary — Geist Sans**

- Navigation.
- Body text.
- UI elements.
- Labels.
- Buttons.
- Supporting descriptions.

**Secondary — Instrument Serif**

- Editorial headlines.
- Selected emphasis.
- Large decorative statements.
- Narrative sections.

Alternative fonts:

- Inter.
- Manrope.
- DM Sans.
- Space Grotesk.
- Playfair Display.

Do not use too many font families. Two families are sufficient.

### Typography Scale

| Element     |   Desktop |  Mobile | Weight  |
| ----------- | --------: | ------: | ------- |
| Display     | 112–160px | 52–72px | 600–700 |
| H1          |  80–112px | 44–64px | 600–700 |
| H2          |   56–72px | 36–48px | 500–600 |
| H3          |   32–40px | 26–32px | 500–600 |
| H4          |   24–28px | 20–24px | 500     |
| Body Large  |   18–20px | 17–18px | 400     |
| Body        |      16px | 15–16px | 400     |
| Caption     |   12–14px | 12–13px | 400     |
| Micro Label |   10–12px | 10–12px | 500     |

### Typography Rules

- Use tight letter spacing for oversized headlines.
- Use generous line height for paragraphs.
- Allow headlines to wrap intentionally.
- Use uppercase micro-labels sparingly.
- Mix serif and sans-serif typography to create contrast.
- Use italic serif typography for selected editorial emphasis.
- Avoid making every section headline visually identical.
- Prioritize readability over decorative typography.

Large typography should feel intentional, not randomly oversized.

---

## 5. Layout & Composition

### Design Approach

Favor editorial layouts over conventional centered-container layouts.

Use:

- Asymmetric grid systems.
- Full-width sections.
- Split-screen compositions.
- Overlapping elements.
- Offset content positioning.
- Large visual interruptions.
- Carefully controlled negative space.

### Container

Recommended maximum width:

- Desktop: 1440px.
- Large desktop: 1600px.
- Content padding: 48–80px.
- Tablet padding: 32px.
- Mobile padding: 20–24px.

### Grid System

Use a flexible 12-column grid for desktop compositions.

Recommended patterns:

- 12-column editorial grid.
- 6/6 split layout.
- 8/4 asymmetric layout.
- 7/5 asymmetric layout.
- Full-bleed visual sections.

Avoid forcing every section into the same grid structure.

### Spacing Scale

Use Tailwind's spacing scale consistently.

| Purpose                 | Suggested Spacing |
| ----------------------- | ----------------- |
| Tight elements          | 4–8px             |
| Component spacing       | 12–20px           |
| Content spacing         | 24–32px           |
| Section spacing         | 64–96px           |
| Large editorial spacing | 120–180px         |
| Dramatic whitespace     | 200px+            |

Spacing should create rhythm and hierarchy.

Do not fill every available space with content.

---

## 6. Navigation

### Visual Direction

Minimal, lightweight, and typography-driven.

Recommended characteristics:

- Transparent or monochromatic background.
- Small logo or wordmark.
- Minimal navigation links.
- Clear spacing between navigation items.
- Subtle hover transitions.
- Optional sticky behavior.

### Navigation Behavior

- Desktop navigation should remain visually lightweight.
- Mobile navigation should use a clean fullscreen or compact overlay.
- Avoid excessive navigation items.
- Include a distinctive CTA when appropriate.
- Navigation should not compete with the hero headline.

---

## 7. Hero Section

The hero is the most important visual moment.

It must immediately communicate the website's identity and establish its artistic direction.

### Composition

Recommended elements:

- Oversized editorial headline.
- Short supporting statement.
- Minimal CTA.
- Strong visual anchor.
- Small metadata or eyebrow label.
- Optional image, video, or abstract visual composition.

### Layout Direction

Do not default to a conventional centered hero.

Explore:

- Left-aligned oversized typography.
- Asymmetric split layouts.
- Full-screen editorial compositions.
- Text overlapping with visual elements.
- Dramatic negative space.
- Vertical and horizontal typographic arrangements.

### Hero Rules

- The headline must be the dominant element.
- Avoid generic gradient backgrounds.
- Avoid excessive text.
- Avoid placing everything inside a card.
- Use intentional line breaks.
- Create an immediate visual focal point.

The hero should feel like the opening frame of a carefully art-directed experience.

---

## 8. Section Design

Each section should have its own visual identity while maintaining a consistent overall design language.

Possible landing page structure:

### Section 01 — Hero

- Strong visual introduction.
- Oversized headline.
- Minimal supporting copy.
- Primary CTA.

### Section 02 — Introduction

- Editorial statement.
- Large typography.
- Asymmetric text arrangement.

### Section 03 — Featured Content

- Large images or visual compositions.
- Experimental grid.
- Minimal metadata.

### Section 04 — Key Features / Services

- Distinctive layouts.
- Typography-driven hierarchy.
- Minimal separators.
- Avoid generic icon-card grids.

### Section 05 — Visual Showcase

- Full-width visual elements.
- Large imagery.
- Creative transitions.
- Optional overlapping compositions.

### Section 06 — Statement / Philosophy

- Large editorial text.
- Contrasting typography.
- Generous whitespace.

### Section 07 — Final CTA

- Strong visual conclusion.
- Clear call to action.
- Minimal supporting content.

### Section 08 — Footer

- Minimal information architecture.
- Strong typographic identity.
- Clear navigation.
- Copyright and social links.

These sections are structural suggestions, not mandatory components. Adapt them to the actual website's content and purpose.

---

## 9. Components

### Buttons

Buttons should be minimal and typography-driven.

**Primary Button**

- Background: `bg-black`.
- Text: `text-white`.
- Hover: `bg-neutral-800`.
- Padding: `px-6 py-3`.
- Radius: `rounded-none` or `rounded-full`, depending on the art direction.

**Secondary Button**

- Background: `bg-transparent`.
- Text: `text-black`.
- Border: `border border-black`.
- Hover: `bg-black text-white`.

Button design must remain consistent across the website.

Use subtle arrow movement or icon transitions for interactive feedback.

### Cards

Avoid generic rounded SaaS cards.

Preferred styles:

- Borderless editorial compositions.
- Thin monochromatic borders.
- Large image containers.
- Typography-led content.
- Asymmetric image and text positioning.

Use `rounded-none`, `rounded-sm`, or `rounded-md` selectively.

Do not use excessive shadows.

### Dividers

Use thin neutral borders.

- Light background: `border-neutral-200`.
- Dark background: `border-neutral-800`.

Use dividers to establish visual rhythm and separate editorial content.

### Images

Images should feel intentional and editorial.

Prioritize:

- Architectural photography.
- Abstract compositions.
- High-contrast photography.
- Minimalist objects.
- Artistic textures.
- Cinematic imagery.

Use grayscale or monochromatic image treatments when appropriate.

Avoid generic stock-photo aesthetics.

---

## 10. Imagery & Visual Assets

Images are an essential part of the design language.

### Image Treatment

- High-quality photography.
- Strong compositions.
- Controlled contrast.
- Monochromatic treatments.
- Intentional cropping.
- Varied aspect ratios.

### Image Guidelines

- Use `object-cover` for editorial image containers.
- Use `overflow-hidden` for controlled image compositions.
- Avoid excessive border radiuses.
- Maintain consistent image quality.
- Do not stretch images.
- Use real visual assets instead of placeholder gradients.

Do not invent image URLs or reference nonexistent assets.

If appropriate assets are unavailable, use tasteful CSS-based compositions or clearly defined placeholders.

---

## 11. Motion & Interaction

Motion should enhance the experience, not distract from it.

Use subtle, intentional animation.

### Animation Principles

- Smooth.
- Natural.
- Controlled.
- Purposeful.
- Responsive to user interaction.

### Recommended Effects

**Page Entrance**

- Subtle fade-in.
- Small vertical movement.
- Staggered text reveal.

**Scroll Interaction**

- Section reveal.
- Image parallax.
- Subtle opacity transitions.
- Controlled horizontal movement.

**Hover Interaction**

- Image scale.
- Underline animation.
- Arrow translation.
- Background inversion.
- Text opacity changes.

**Navigation**

- Smooth menu transitions.
- Minimal overlay animation.

### Timing

| Interaction        | Duration   |
| ------------------ | ---------- |
| Micro interaction  | 150–250ms  |
| Button hover       | 200–300ms  |
| Element reveal     | 500–800ms  |
| Section transition | 600–1000ms |

Use easing curves such as:

- `ease-out`.
- `cubic-bezier(0.22, 1, 0.36, 1)`.

Avoid:

- Excessive bouncing.
- Unnecessary rotation.
- Constant movement.
- Overly complicated scroll effects.
- Animation that delays access to content.

Respect `prefers-reduced-motion`.

---

## 12. Elevation & Depth

This design system prioritizes composition over artificial depth.

Use:

- Borders.
- Layering.
- Overlapping elements.
- Contrast.
- Image positioning.
- Subtle shadows only when necessary.

### Shadow Rules

Prefer no shadow.

When required:

- Use subtle black-based shadows.
- Avoid colored shadows.
- Avoid excessive elevation.
- Avoid the typical floating SaaS card aesthetic.

Depth should come from the composition itself.

---

## 13. Responsive Design

The design must work across desktop, tablet, and mobile.

### Desktop

- Maximize editorial composition.
- Use asymmetric grids.
- Allow oversized typography.
- Use generous whitespace.
- Enable sophisticated interactions.

### Tablet

- Simplify complex compositions.
- Reduce typography scale.
- Preserve visual hierarchy.
- Adjust grid proportions.

### Mobile

- Prioritize readability.
- Stack complex layouts.
- Reduce excessive whitespace.
- Avoid horizontal overflow.
- Maintain strong typography.
- Simplify animations.
- Make touch targets at least 44px.
- Ensure navigation is accessible.

Never simply shrink the desktop layout.

Create intentional mobile compositions.

---

## 14. Accessibility & Performance

### Accessibility

- Use semantic HTML.
- Maintain sufficient text contrast.
- Provide accessible labels.
- Ensure keyboard navigation.
- Include visible focus states.
- Provide alt text for meaningful images.
- Respect reduced motion preferences.

### Performance

- Optimize image dimensions.
- Use modern image formats when available.
- Lazy-load below-the-fold images.
- Avoid unnecessary re-renders.
- Avoid excessive animation libraries and effects.
- Keep initial page loading fast.
- Prevent layout shifts.

A visually impressive website must also feel fast.

---

## 15. Design Do's & Don'ts

### DO

- Create a strong visual identity.
- Use typography as a primary design element.
- Experiment with asymmetric layouts.
- Use whitespace intentionally.
- Create visual rhythm between sections.
- Maintain strict monochromatic consistency.
- Use subtle and meaningful interactions.
- Treat every section as part of a cohesive visual narrative.
- Pay attention to small details and alignment.
- Make the experience feel polished and intentional.

### DON'T

- Build a generic SaaS landing page.
- Use colorful gradients.
- Introduce random accent colors.
- Use excessive rounded cards.
- Overuse shadows.
- Use repetitive three-column feature grids.
- Make every section look identical.
- Add unnecessary decorative elements.
- Use arbitrary spacing values everywhere.
- Overuse animations.
- Use emojis as interface icons.
- Sacrifice usability for visual experimentation.

---

## 16. Final Implementation Direction

The final result should look like a professionally art-directed website rather than a typical AI-generated landing page.

### Quality Priorities

1. Strong visual identity.
2. Excellent typography.
3. Distinctive composition.
4. Consistent monochromatic palette.
5. Intentional whitespace.
6. High-quality visual assets.
7. Smooth interactions.
8. Responsive behavior.
9. Accessibility.
10. Performance.

### Final Instructions for the AI Agent

Before implementation:

1. Read this entire DESIGN.md file.
2. Understand the visual direction and design constraints.
3. Plan the landing page structure.
4. Establish typography hierarchy and spacing.
5. Identify the visual focal point of each section.
6. Ensure all sections share a cohesive visual language.

During implementation:

- Follow this design system strictly.
- Do not introduce colors outside the approved palette.
- Do not fall back to generic component layouts.
- Do not make every section look like a collection of cards.
- Prioritize visual composition over unnecessary decoration.
- Use reusable React components without sacrificing creative freedom.

After implementation:

- Review the entire page as one cohesive visual experience.
- Check typography, alignment, spacing, and proportions.
- Verify desktop, tablet, and mobile layouts.
- Test all interactive elements.
- Remove unnecessary visual clutter.
- Refine details until the result feels intentional and professionally designed.

**The goal is not to create a conventional landing page. The goal is to create a distinctive digital experience with the visual quality, creativity, and attention to detail expected from an Awwwards-level website.**
