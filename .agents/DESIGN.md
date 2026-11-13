# UWAISGEN — DESIGN SYSTEM

Version: 1.0  
Status: Official Design Guidelines  
Project: UwaisGen  
Design Direction: Clean, Minimalist, Mobile-First Luxury E-Commerce

---

# 1. BRAND OVERVIEW

## 1.1 About UwaisGen

UwaisGen is a premium handmade bags and wallets brand based in Bali, Indonesia.

The brand celebrates Balinese craftsmanship through products made using:

- Traditional Balinese Endek woven fabric.
- Natural jute (goni).
- Genuine leather.

Every product represents the combination of local heritage, contemporary design, quality craftsmanship, and sustainable values.

## 1.2 Brand Positioning

**Bali Heritage Meets Modern Craftsmanship.**

UwaisGen brings traditional Balinese materials and craftsmanship into timeless, modern accessories.

## 1.3 Brand Personality

The visual identity must communicate:

- Elegant
- Authentic
- Timeless
- Natural
- Minimalist
- Premium
- Sustainable
- Human-centered

## 1.4 Brand Tagline

Primary tagline:

"Crafted in Bali. Made with Heritage."

Hero headline:

"Crafted by Heritage, Designed for Today."

---

# 2. DESIGN PHILOSOPHY

The website follows:

**Clean, Minimalist, Mobile-First Luxury E-Commerce.**

The interface must look premium without becoming complicated.

Prioritize:

1. Clarity over decoration.
2. Usability over unnecessary visual effects.
3. Product photography over excessive UI elements.
4. Consistency over individual component styling.
5. Mobile usability over desktop-only aesthetics.
6. Whitespace over crowded layouts.

The website should feel calm, elegant, natural, and effortless to navigate.

---

# 3. COLOR SYSTEM

## 3.1 Primary Brand Color

UwaisGen's official primary color is:

`#1D6F6E`

This color represents the brand's modern, natural, and elegant identity.

Never replace the primary brand color with default shadcn blue, purple, or violet.

## 3.2 Primary Color Scale

| Token       | Hex     | Usage                 |
| ----------- | ------- | --------------------- |
| Primary 50  | #EAF4F3 | Soft backgrounds      |
| Primary 100 | #D2E7E5 | Highlight backgrounds |
| Primary 200 | #A8D0CD | Subtle borders        |
| Primary 300 | #79B3AF | Decorative accents    |
| Primary 400 | #438F8C | Secondary accents     |
| Primary 500 | #1D6F6E | Main brand color      |
| Primary 600 | #195F5E | Hover states          |
| Primary 700 | #155655 | Active states         |
| Primary 800 | #124746 | Dark accents          |
| Primary 900 | #0C3535 | Deep brand accents    |

## 3.3 Natural Color Palette

| Name            | Hex     | Usage                    |
| --------------- | ------- | ------------------------ |
| Natural Cream   | #F5F0E7 | Main section backgrounds |
| Warm Background | #FAF8F3 | Website background       |
| Sand Beige      | #E5D9C8 | Secondary surfaces       |
| Woven Tan       | #B58A62 | Decorative accents       |
| Heritage Brown  | #6B4D3E | Editorial accents        |
| Olive Leaf      | #606A50 | Sustainability accents   |
| Charcoal        | #292722 | Main text                |
| White           | #FFFFFF | Cards and clean surfaces |

## 3.4 Semantic Color Tokens

Use shadcn semantic CSS variables.

| Token                | Value   |
| -------------------- | ------- |
| background           | #FAF8F3 |
| foreground           | #292722 |
| card                 | #FFFFFF |
| card-foreground      | #292722 |
| popover              | #FFFFFF |
| popover-foreground   | #292722 |
| primary              | #1D6F6E |
| primary-foreground   | #FFFFFF |
| secondary            | #F5F0E7 |
| secondary-foreground | #292722 |
| muted                | #F0EBE2 |
| muted-foreground     | #756F66 |
| accent               | #EAF4F3 |
| accent-foreground    | #155655 |
| destructive          | #B42318 |
| border               | #E5DED3 |
| input                | #E5DED3 |
| ring                 | #1D6F6E |

Use semantic tokens instead of hardcoded colors inside components.

## 3.5 Color Distribution

Recommended visual balance:

- 55% warm white and natural cream.
- 25% brand teal.
- 15% natural earth tones.
- 5% additional decorative accents.

Do not make the entire website teal.

Use the primary color strategically for important actions, navigation highlights, and brand accents.

---

# 4. TYPOGRAPHY SYSTEM

UwaisGen uses a combination of elegant serif typography and modern sans-serif typography.

## 4.1 Display Font

Font: Cormorant Garamond

Usage:

- Hero headings.
- Main section headings.
- Editorial headlines.
- Brand storytelling.
- Selected promotional text.

Weights:

- Regular 400
- Medium 500
- SemiBold 600
- Bold 700

## 4.2 Body Font

Font: DM Sans

Usage:

- Navigation.
- Paragraphs.
- Product names.
- Product descriptions.
- Buttons.
- Forms.
- Labels.
- Prices.
- Interface elements.

Weights:

- Regular 400
- Medium 500
- SemiBold 600
- Bold 700

## 4.3 Typography Scale

| Element      | Desktop | Mobile |
| ------------ | ------- | ------ |
| Hero Heading | 64px    | 36px   |
| H1           | 52px    | 34px   |
| H2           | 40px    | 30px   |
| H3           | 32px    | 26px   |
| H4           | 24px    | 22px   |
| Body Large   | 18px    | 16px   |
| Body         | 16px    | 14px   |
| Small        | 14px    | 13px   |
| Caption      | 12px    | 12px   |

Headings should use Cormorant Garamond.

Body text and interface elements should use DM Sans.

Avoid overly small text, especially on mobile.

---

# 5. SPACING SYSTEM

Use a consistent 4px-based spacing scale.

| Token | Value |
| ----- | ----- |
| 1     | 4px   |
| 2     | 8px   |
| 3     | 12px  |
| 4     | 16px  |
| 5     | 20px  |
| 6     | 24px  |
| 8     | 32px  |
| 10    | 40px  |
| 12    | 48px  |
| 16    | 64px  |
| 20    | 80px  |
| 24    | 96px  |

## 5.1 Container

Maximum content width: 1280px.

Horizontal padding:

- Desktop: 64px.
- Tablet: 32px.
- Mobile: 20px.

## 5.2 Section Spacing

- Desktop: 80px–112px.
- Tablet: 64px–80px.
- Mobile: 48px–64px.

Maintain consistent spacing between sections.

Avoid overcrowded layouts.

---

# 6. LAYOUT AND RESPONSIVE DESIGN

UwaisGen must follow a mobile-first implementation strategy.

Design mobile layouts first, then expand them for tablet and desktop.

## 6.1 Breakpoints

Use Tailwind CSS breakpoints:

| Device        | Width            |
| ------------- | ---------------- |
| Small mobile  | 360px            |
| Mobile        | 390px–430px      |
| Tablet        | 768px            |
| Desktop       | 1024px           |
| Large desktop | 1280px and above |

## 6.2 Responsive Rules

Mobile:

- Single-column layouts for content sections.
- Two-column product grids.
- Compact header.
- Bottom navigation where appropriate.
- Full-width primary buttons when useful.
- Simplified product filters.
- Sticky purchase actions on product details.

Tablet:

- Balanced two-column layouts.
- Flexible product grids.
- Comfortable spacing.

Desktop:

- Maximum four-column product grid.
- Spacious navigation.
- Editorial image layouts.
- Wider content sections.

## 6.3 Mobile Usability

Every page must be comfortable to use on smartphones.

Requirements:

- Minimum touch target: 44x44px.
- Minimum button height: 44px.
- Recommended primary button height: 48–52px.
- Mobile horizontal padding: 20px.
- Avoid horizontal overflow.
- Keep important actions easy to reach.
- Use readable text sizes.
- Avoid unnecessarily complicated interactions.

---

# 7. COMPONENT DESIGN RULES

Use shadcn/ui as the foundation for reusable interface components.

All components must follow UwaisGen's semantic color tokens.

## 7.1 Buttons

Variants:

- Primary
- Secondary
- Outline
- Ghost
- Destructive
- Link

Primary:

- Background: Primary 500.
- Text: White.
- Hover: Primary 600.
- Active: Primary 700.

Secondary:

- Background: Natural Cream.
- Text: Charcoal.

Outline:

- Transparent background.
- Border: Warm beige.
- Text: Charcoal or Primary.

Button rules:

- Consistent height.
- Clear action labels.
- No unnecessary gradients.
- Subtle hover transitions.
- Accessible focus states.

## 7.2 Cards

Cards should use:

- White or Natural Cream surfaces.
- Subtle warm borders.
- Minimal shadows.
- Consistent spacing.
- 8–12px border radius.

Avoid excessive elevation.

## 7.3 Product Cards

Product cards are among the most important components.

Must contain:

- Product image.
- Product name.
- Product price.
- Optional material information.
- Optional availability badge.
- Wishlist action.

Image ratio:

- 4:5.

Desktop:

- Four columns.

Mobile:

- Two columns.

Product cards must be visually clean and consistent.

## 7.4 Inputs

Input fields should:

- Have clear labels.
- Use warm beige borders.
- Use visible focus states.
- Have sufficient height.
- Display understandable validation messages.

## 7.5 Badges

Use badges for:

- New Arrival.
- Best Seller.
- Sold Out.
- Limited Edition.

Use soft teal, tan, or neutral backgrounds.

Avoid excessive colorful badges.

## 7.6 Dialog and Sheet

Use shadcn Dialog and Sheet components.

Desktop:

- Dialog or side drawer where appropriate.

Mobile:

- Bottom sheet for filters and lightweight selection interfaces.
- Full-height drawer when needed for complex cart content.

Always provide a clear close action.

---

# 8. ICON SYSTEM

Official icon library:

`@remixicon/react`

Remix Icon is the exclusive icon library for UwaisGen.

Do not mix Remix Icon with Lucide, Font Awesome, or other icon libraries.

## 8.1 Icon Style

Use Line variants by default.

Use Fill variants only when:

- An item is selected.
- A wishlist item is active.
- A navigation item is active.
- A clear status requires visual emphasis.

## 8.2 Icon Sizes

| Usage             | Size      |
| ----------------- | --------- |
| Small inline icon | 16px      |
| Standard UI icon  | 20px      |
| Navigation icon   | 20–22px   |
| Large action icon | 24px      |
| Decorative icon   | 28px–32px |

## 8.3 Icon Rules

- Maintain consistent icon sizes.
- Use clear and recognizable icons.
- Avoid decorative icons without a purpose.
- Provide accessible labels for icon-only buttons.
- Use consistent stroke appearance.

---

# 9. NAVIGATION SYSTEM

Navigation must be simple and predictable.

## 9.1 Desktop Header

Recommended elements:

- Brand logo.
- Home.
- Shop.
- Collections.
- Our Story.
- Search.
- Wishlist.
- Shopping Bag.

Avoid unnecessary navigation items.

## 9.2 Mobile Header

Recommended elements:

- Logo on the left.
- Search action.
- Shopping bag.
- Hamburger menu.

Keep the header compact.

## 9.3 Mobile Bottom Navigation

Recommended items:

- Home.
- Shop.
- Wishlist.
- Bag.
- More.

Use short text labels alongside icons.

Do not overload the bottom navigation.

---

# 10. PRODUCT IMAGE AND PHOTOGRAPHY DIRECTION

Photography is a major part of UwaisGen's visual identity.

The product must remain the visual focus.

## 10.1 Photography Style

Use:

- Natural lighting.
- Soft shadows.
- Warm neutral backgrounds.
- Editorial compositions.
- Realistic product textures.
- Clean and premium styling.

## 10.2 Product Photography

Prioritize:

- Clear product visibility.
- Front and side angles.
- Material close-ups.
- Detail shots.
- Lifestyle photographs.

## 10.3 Artisan Photography

Show:

- Balinese artisans.
- Handmade production processes.
- Endek weaving details.
- Leather craftsmanship.
- Local materials.

Do not use generic stock imagery as a substitute for authentic brand photography when real assets are available.

## 10.4 Image Guidelines

- Maintain consistent image aspect ratios.
- Use appropriate image optimization.
- Avoid stretching images.
- Use object-cover for product photography when appropriate.
- Provide descriptive alt text.
- Use responsive image sizes.

---

# 11. ANIMATION AND INTERACTIONS

Animations must be subtle and functional.

Recommended duration:

- Hover: 200ms.
- Button interaction: 200ms.
- Drawer transition: 250–300ms.
- Section reveal: 300–500ms.

Allowed:

- Subtle image hover zoom.
- Button hover transitions.
- Smooth drawer opening.
- Small fade-in transitions.
- Subtle navigation transitions.

Avoid:

- Excessive parallax.
- Large bouncing animations.
- Constant moving elements.
- Aggressive page transitions.
- Automatic carousels that distract users.

Respect reduced-motion preferences.

---

# 12. E-COMMERCE UX PRINCIPLES

UwaisGen is a frontend-only e-commerce website.

There is no backend, database, authentication, admin dashboard, or payment gateway.

Orders are completed through WhatsApp.

## 12.1 Shopping Experience

Users should be able to:

- Browse products.
- Search products.
- Filter by category and material.
- Sort products.
- View product details.
- Select available variants.
- Add products to cart.
- Manage cart quantities.
- Add products to wishlist.
- Place orders through WhatsApp.

## 12.2 WhatsApp Ordering

WhatsApp is the primary ordering channel.

The ordering experience must be straightforward.

Use clear CTA labels:

- Order via WhatsApp.
- Add to Bag.
- Continue Shopping.
- Proceed to WhatsApp.

Order messages should include:

- Product name.
- Product variant, if applicable.
- Quantity.
- Unit price.
- Order subtotal.
- Product URL.
- Customer information when supplied.

Do not display a fake payment or online checkout flow.

The actual WhatsApp business number must be configurable in one centralized location.

## 12.3 Cart and Wishlist

Use localStorage through Zustand persistence.

Display clear empty states.

Keep cart quantity and total price easy to understand.

Do not make users navigate through unnecessary steps.

---

# 13. PAGE DESIGN GUIDELINES

## 13.1 Homepage

Recommended sections:

1. Announcement Bar.
2. Navigation Header.
3. Hero Section.
4. Shop by Category.
5. Best Sellers.
6. Brand Story.
7. Materials and Craftsmanship.
8. Sustainability Story.
9. Customer Testimonials.
10. Instagram Gallery.
11. Newsletter, if required.
12. Footer.

Keep the homepage visually balanced.

Avoid placing too many sections above the fold.

## 13.2 Shop Page

Must contain:

- Page title.
- Short introduction.
- Category filters.
- Material filters.
- Sorting controls.
- Product grid.
- Clear empty state.

On mobile, use a Filter & Sort button that opens a bottom sheet.

## 13.3 Product Detail Page

Recommended content order:

1. Product image gallery.
2. Product name.
3. Product price.
4. Short description.
5. Available variants.
6. Quantity selector.
7. Material information.
8. Product dimensions.
9. Craftsmanship details.
10. Add to Bag button.
11. Order via WhatsApp button.
12. Related products.

On mobile, keep the main purchase action easily accessible.

## 13.4 About Page

Focus on:

- Brand story.
- Balinese heritage.
- Local artisans.
- Handmade process.
- Community impact.

Use editorial layouts and authentic photography.

---

# 14. ACCESSIBILITY

Accessibility must be considered throughout the website.

Requirements:

- Semantic HTML.
- Proper heading hierarchy.
- Accessible form labels.
- Visible keyboard focus.
- Sufficient color contrast.
- Descriptive image alt text.
- Accessible icon buttons.
- Keyboard-friendly dialogs and menus.
- Clear error messages.

Do not rely on color alone to communicate product availability or validation status.

---

# 15. PERFORMANCE

The website should feel fast and lightweight.

Prioritize:

- Optimized product images.
- Lazy loading below-the-fold images.
- Avoiding unnecessary dependencies.
- Minimal JavaScript where possible.
- Reusable components.
- Efficient state management.
- Avoiding unnecessary re-renders.

Do not sacrifice mobile performance for visual effects.

---

# 16. DESIGN CONSISTENCY RULES

These rules are mandatory for all pages and components.

1. Always use the official UwaisGen color palette.
2. Always use semantic shadcn tokens.
3. Use Cormorant Garamond for display typography.
4. Use DM Sans for body and interface typography.
5. Use Remix Icon exclusively.
6. Prioritize mobile-first layouts.
7. Keep the interface clean and uncluttered.
8. Maintain consistent spacing.
9. Reuse existing components before creating new ones.
10. Maintain consistent border radii.
11. Avoid unnecessary gradients.
12. Avoid excessive shadows.
13. Avoid excessive animations.
14. Prioritize authentic product photography.
15. Every interaction must have a clear purpose.
16. Do not introduce backend or database features.
17. All ordering actions must use WhatsApp.
18. Do not invent brand assets, product claims, or testimonials.

---

# 17. FINAL QUALITY CHECKLIST

Before considering a page complete, verify:

## Visual Quality

- [ ] Uses UwaisGen brand colors.
- [ ] Typography is consistent.
- [ ] Spacing is consistent.
- [ ] Components are reusable.
- [ ] Product imagery is properly displayed.
- [ ] No unnecessary visual decoration.

## Mobile UX

- [ ] Tested at 360px width.
- [ ] Tested at 390px width.
- [ ] Tested at 430px width.
- [ ] No horizontal overflow.
- [ ] Buttons are easy to tap.
- [ ] Navigation is understandable.
- [ ] Text is readable.
- [ ] Important actions are easy to reach.

## Functional Quality

- [ ] All buttons perform their intended actions.
- [ ] Navigation works.
- [ ] Forms provide clear feedback.
- [ ] Cart interactions work.
- [ ] WhatsApp links are correctly generated.
- [ ] Empty states are implemented.
- [ ] No broken images or links.

## Technical Quality

- [ ] TypeScript checks pass.
- [ ] Production build succeeds.
- [ ] No critical console errors.
- [ ] No unnecessary dependencies.
- [ ] Existing React Router configuration is preserved.

---

# FINAL DESIGN PRINCIPLE

UwaisGen should feel like a premium Balinese artisan brand, not a generic e-commerce template.

The products, materials, craftsmanship, and stories must remain the center of attention.

The interface should quietly support the shopping experience through simplicity, consistency, and clarity.

**Less clutter. More craftsmanship. Better shopping experience.**
