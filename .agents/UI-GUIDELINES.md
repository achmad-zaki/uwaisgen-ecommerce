# UwaisGen — UI/UX Guidelines

**Version:** 1.0  
**Project:** UwaisGen Website  
**Platform:** Responsive Web Application  
**Framework:** React Router  
**Styling:** Tailwind CSS v4 + shadcn/ui  
**Icon Library:** Remix Icon (`@remixicon/react`)  
**Design Reference:** `DESIGN.md`

---

## 1. Purpose & Scope

This document defines the UI/UX implementation guidelines for the UwaisGen website.

It provides page structures, layout specifications, navigation behavior, component usage, responsive behavior, and user interaction patterns.

The purpose is to ensure every page has a consistent, intuitive, accessible, and premium shopping experience.

### Project Scope

UwaisGen is a frontend-only e-commerce catalog website.

The website must:

- Showcase handmade bags and wallets.
- Present Balinese heritage and craftsmanship.
- Allow customers to browse products.
- Allow customers to manage their cart and wishlist.
- Redirect customers to WhatsApp to complete their orders.
- Provide an engaging brand storytelling experience.

### Out of Scope

Do not implement:

- Backend API.
- Database.
- Authentication or user registration.
- Admin dashboard.
- Payment gateway.
- Order management system.
- Order tracking system.

All product information must be stored in static TypeScript data files.

Cart and wishlist data may be persisted using browser localStorage.

---

## 2. Design Direction

### Design Concept

**Clean, Minimalist, Mobile-First Luxury E-Commerce**

The website should communicate:

- Organic luxury.
- Modern Balinese heritage.
- Authentic craftsmanship.
- Natural materials.
- Premium handmade products.

### User Experience Principles

1. Simplicity — Keep interfaces clean and avoid unnecessary elements.
2. Clarity — Every action must have an obvious purpose.
3. Consistency — Reuse components and interaction patterns.
4. Accessibility — Ensure readable text and accessible controls.
5. Mobile-first — Prioritize mobile usability before desktop enhancements.
6. Product-focused — Product photography must be the primary visual element.
7. Conversion-focused — Make product discovery and WhatsApp ordering straightforward.

---

## 3. Global Layout

### Container

Use a consistent content container throughout the website.

- Maximum content width: 1280px.
- Desktop horizontal padding: 64px.
- Tablet horizontal padding: 32px.
- Mobile horizontal padding: 20px.
- Center content horizontally.

### Page Structure

Most pages should follow this structure:

1. Announcement Bar.
2. Main Navigation.
3. Main Content.
4. Footer.
5. Mobile-specific navigation or actions where appropriate.

### Spacing

Use spacing tokens defined in `DESIGN.md`.

Avoid arbitrary spacing values unless required by a specific layout.

### Background

Use semantic background tokens:

- Main page: `bg-background`.
- Cards: `bg-card`.
- Secondary sections: `bg-secondary`.
- Accent areas: `bg-accent`.

Never introduce hardcoded HEX colors inside page components.

---

## 4. Navigation

### Desktop Navbar

The desktop navbar should be clean, minimal, and horizontally aligned.

**Left:**

- UwaisGen logo.

**Center:**

- Home.
- Shop.
- Our Craft.
- About.

**Right:**

- Wishlist icon.
- Shopping bag icon with item count.

### Mobile Navbar

Mobile navigation should prioritize simplicity.

Header:

- Menu button.
- UwaisGen logo.
- Shopping bag icon.

Use a compact mobile navigation pattern with no excessive nested menus.

A mobile bottom navigation may be used with:

- Home.
- Shop.
- Wishlist.
- Cart.

Avoid displaying redundant navigation controls simultaneously.

### Announcement Bar

A slim announcement bar can appear above the navbar.

Example:
"Handcrafted in Bali · Made with Heritage"

Keep the height compact and the message concise.

### Navigation Behavior

- Logo redirects to homepage.
- Shop redirects to `/products`.
- Wishlist redirects to `/wishlist`.
- Cart redirects to `/cart`.
- Active navigation items must have a visible active state.
- Navigation must remain usable on small screens.

---

## 5. Homepage — `/`

The homepage introduces the brand, highlights products, and guides visitors toward shopping.

### Section 1: Announcement Bar

Display a short brand or promotional message.

Keep it minimal and avoid rotating announcements unless necessary.

### Section 2: Hero Section

**Purpose:** Establish the UwaisGen visual identity.

Content:

- Small eyebrow text: "BALI HERITAGE COLLECTION".
- Main heading: "Crafted by Heritage, Designed for Today."
- Supporting text explaining handmade products and Balinese craftsmanship.
- Primary CTA: "Explore Collection".
- Secondary CTA: "Our Story".
- Large lifestyle or product photography.

Design:

- Premium editorial composition.
- Strong visual hierarchy.
- Generous whitespace.
- Natural colors and textures.
- Avoid excessive gradients and decorative effects.

The hero image should communicate the product's craftsmanship and natural material quality.

### Section 3: Shop by Category

Display product categories in visual cards.

Categories:

- Handbags.
- Clutches.
- Wallets.
- Pouches.

Each category card should include:

- Category image.
- Category name.
- Short description or product count where useful.
- Clear navigation to the relevant product listing.

Use a responsive grid.

### Section 4: Best Sellers

Display selected popular products.

Each product card should contain:

- Product image.
- Product name.
- Price.
- Optional badge such as "Best Seller" or "New".
- Wishlist action.

Use four columns on desktop and two columns on mobile.

CTA: "View All Products".

### Section 5: Brand Story

Introduce the story behind UwaisGen.

Suggested heading:
"More Than a Bag. A Piece of Bali."

Content should communicate:

- Balinese heritage.
- Local craftsmanship.
- Handmade quality.
- Cultural inspiration.
- Support for local artisans.

Use editorial photography and concise storytelling.

CTA: "Discover Our Story".

### Section 6: Materials & Craftsmanship

Showcase the materials used in UwaisGen products.

Materials:

- Balinese Endek.
- Jute / Goni.
- Genuine Leather.

Each material should have:

- Supporting image.
- Material name.
- Short explanation.
- Relevant visual texture.

### Section 7: Sustainability / Local Impact

Explain the brand's commitment to:

- Supporting local artisans.
- Preserving traditional craftsmanship.
- Using natural materials where appropriate.
- Supporting the local economy.
- Women's empowerment.

Avoid making unsupported environmental or ethical claims.

### Section 8: Testimonials

Display customer testimonials only when genuine customer feedback is available.

Do not generate fake customer names, reviews, ratings, or testimonials.

### Section 9: Newsletter or WhatsApp CTA

Use a simple contact-oriented section.

Suggested heading:
"Bring a Piece of Bali Into Your Everyday Life."

CTA: "Chat With Us".

The CTA should open the official WhatsApp contact.

### Section 10: Footer

Include:

- Brand logo.
- Short brand description.
- Navigation links.
- Product category links.
- Contact information.
- WhatsApp link.
- Instagram link.
- Copyright information.

Keep the footer organized and uncluttered.

---

## 6. Shop Page — `/products`

### Purpose

Allow customers to discover and browse the product catalog.

### Page Header

Display:

- Breadcrumb.
- Page title: "Our Collection".
- Short description.
- Product count.

### Product Grid

Desktop:

- Four columns.

Tablet:

- Three columns where space allows.

Mobile:

- Two columns.

Product image aspect ratio: 4:5.

### Product Card

Each card should display:

- Product image.
- Product name.
- Price.
- Material label where useful.
- Optional product badge.
- Wishlist button.

Interactions:

- Clicking the product image or title opens the product detail page.
- Wishlist button toggles favorite state.
- Product cards must have consistent image dimensions.

### Filters

Available filters:

- Category.
- Material.
- Color.
- Price range.
- Availability.

Materials:

- Endek.
- Goni.
- Leather.

### Sorting

Available sorting options:

- Featured.
- Newest.
- Price: Low to High.
- Price: High to Low.
- Name: A to Z.

### Filter Behavior

Desktop:

- Use a compact filter sidebar or horizontal filter toolbar.

Mobile:

- Use a bottom sheet or drawer.
- Provide Apply and Reset actions.
- Show selected filter count.
- Avoid overwhelming the user with too many controls.

### Empty State

When no products match the selected filters:

- Display a simple empty state.
- Explain that no matching products were found.
- Provide a clear reset filters action.

---

## 7. Product Detail Page — `/products/:slug`

### Purpose

Provide all information customers need before purchasing.

### Layout

Desktop:

- Two-column layout.
- Left: Product image gallery.
- Right: Product information and purchase actions.

Mobile:

- Stacked layout.
- Product gallery first.
- Product information below.
- Sticky bottom purchase CTA.

### Product Gallery

Include:

- Main product image.
- Thumbnail gallery.
- Optional image zoom.
- Responsive image behavior.

Product images should preserve their natural quality and aspect ratio.

### Product Information

Display:

- Product name.
- Price.
- Short description.
- Material.
- Color.
- Dimensions.
- Availability.
- Product SKU where available.

Do not display unavailable product attributes.

### Purchase Actions

Primary CTA:
"Add to Cart"

Secondary CTA:
"Order via WhatsApp"

The WhatsApp action should include:

- Product name.
- Product URL.
- Selected quantity.
- Selected variant if applicable.

### Additional Information

Use simple accordion sections for:

- Product Description.
- Materials & Craftsmanship.
- Care Instructions.
- Shipping Information.

Avoid excessive content above the primary purchase action.

### Related Products

Show a small collection of related products below the product details.

Use consistent Product Card components.

### Not Found State

If a product slug does not exist:

- Display a clear product-not-found message.
- Provide a link back to the Shop page.

---

## 8. Cart Page — `/cart`

### Purpose

Allow customers to review products before contacting the brand through WhatsApp.

### Cart Item

Each item should display:

- Product thumbnail.
- Product name.
- Selected variant if applicable.
- Unit price.
- Quantity selector.
- Subtotal.
- Remove action.

### Cart Summary

Display:

- Total items.
- Subtotal.
- Estimated total where applicable.

Do not calculate shipping costs without a reliable shipping integration.

### Primary CTA

"Continue Order via WhatsApp"

When clicked:

1. Validate that the cart contains items.
2. Generate a formatted WhatsApp message.
3. Include product names, quantities, and prices.
4. Include the calculated subtotal.
5. Open the official WhatsApp contact.

### Empty Cart

Display:

- Shopping bag illustration or simple icon.
- Message: "Your bag is waiting for something special."
- CTA: "Explore Collection".

### Persistence

Cart data must persist through localStorage.

Do not use a backend or database.

---

## 9. Wishlist Page — `/wishlist`

### Purpose

Allow customers to save products they are interested in.

### Wishlist Grid

Use the same Product Card component as the Shop page.

### Empty Wishlist

Display:

- Empty state icon.
- Message: "Your wishlist is waiting for your favorites."
- CTA: "Explore Collection".

### Interactions

- Add or remove products from wishlist.
- Update wishlist count in the navbar.
- Persist wishlist data in localStorage.

---

## 10. About Page — `/about`

### Purpose

Tell the story of UwaisGen and establish emotional connections with customers.

### Recommended Sections

1. Hero — Brand introduction.
2. Our Story — The beginning and purpose of UwaisGen.
3. Our Philosophy — Heritage meets modern craftsmanship.
4. Our Values — Quality, authenticity, sustainability, and community.
5. Our People — Balinese artisans and local craftsmanship.
6. CTA — Explore the collection.

### Visual Direction

- Editorial layout.
- Large lifestyle photography.
- Natural textures.
- Balanced text and imagery.
- Generous whitespace.

The writing style should feel warm, authentic, and premium.

---

## 11. Our Craft Page — `/our-craft`

### Purpose

Showcase the craftsmanship, materials, and production process behind UwaisGen products.

### Recommended Sections

**1. Craftsmanship Hero**

Introduce the handmade process.

**2. Materials**

Present:

- Balinese Endek.
- Jute / Goni.
- Genuine Leather.

**3. The Making Process**

Show the production stages using authentic photographs.

**4. Local Artisans**

Highlight the people and skills behind the products.

**5. Sustainability and Community**

Explain the brand's local impact and responsible material choices.

**6. CTA**

"Explore Our Collection".

Avoid unsupported claims about material origins, certifications, or environmental impact.

---

## 12. Reusable Components

All pages must use reusable components where appropriate.

Recommended structure:

- AnnouncementBar
- Navbar
- MobileNavigation
- Footer
- PageContainer
- Breadcrumb
- SectionHeading
- ProductCard
- ProductGrid
- ProductBadge
- ProductPrice
- ProductGallery
- ProductFilter
- ProductSort
- QuantitySelector
- WishlistButton
- CartItem
- CartSummary
- EmptyState
- WhatsAppButton
- WhatsAppOrderCTA

Use shadcn/ui for appropriate primitives such as:

- Button.
- Card.
- Badge.
- Input.
- Dialog.
- Sheet.
- Accordion.
- Separator.
- Skeleton.
- Breadcrumb.

Do not create unnecessary abstractions. Reuse components when the UI or behavior is genuinely shared.

---

## 13. Responsive Design

The website must work smoothly across mobile, tablet, and desktop.

### Mobile

- Prioritize essential content.
- Use two-column product grids.
- Maintain at least 44px touch targets.
- Keep navigation compact.
- Use bottom sheets for filters.
- Use sticky purchase CTA on product details.
- Avoid horizontal overflow.
- Keep text readable.

### Tablet

- Use adaptive grid layouts.
- Preserve image quality.
- Avoid overly dense content.
- Keep spacing balanced.

### Desktop

- Use a maximum content width of 1280px.
- Use four-column product grids.
- Use editorial two-column layouts where appropriate.
- Keep navigation spacious.
- Maintain consistent content alignment.

Test at common widths:

- 375px.
- 390px.
- 768px.
- 1024px.
- 1440px.

---

## 14. Interaction & Feedback

Every interactive element must provide clear feedback.

### Buttons

Provide:

- Default state.
- Hover state.
- Active state.
- Disabled state.
- Loading state when applicable.

### Wishlist

- Provide clear active and inactive states.
- Use Remix Icon line variants by default.
- Use fill variants for active states.

### Cart

- Update item count immediately.
- Show confirmation after adding a product.
- Handle quantity changes.
- Handle product removal.

### Dialogs and Drawers

- Use for focused interactions only.
- Avoid unnecessary popups.
- Ensure mobile-friendly sizing.

### Loading States

Use Skeleton components when loading behavior exists.

Do not simulate unnecessary loading for static data.

### Notifications

Use concise feedback messages for actions such as:

- Product added to cart.
- Product removed from wishlist.
- Cart updated.

---

## 15. WhatsApp Ordering

WhatsApp is the only order completion channel.

### Direct Product Ordering

Generate a message containing:

- Customer greeting.
- Product name.
- Product URL.
- Quantity.
- Selected variant where applicable.

### Cart Ordering

Generate a message containing:

- Product list.
- Quantities.
- Unit prices.
- Subtotals.
- Overall subtotal.

### Message Formatting

Use readable WhatsApp message formatting.

The WhatsApp phone number must be stored in a centralized configuration file.

Do not hardcode the phone number across multiple components.

Do not claim an order has been confirmed. Opening WhatsApp only starts a conversation.

---

## 16. Accessibility

Follow accessibility best practices.

- Use semantic HTML.
- Provide meaningful image alt text.
- Maintain sufficient color contrast.
- Use keyboard-accessible interactions.
- Provide visible focus states.
- Use accessible labels for icon-only buttons.
- Ensure dialogs and drawers support keyboard interaction.
- Do not communicate status using color alone.

---

## 17. Photography & Visual Content

Photography is a major part of the UwaisGen shopping experience.

### Product Photography

- Use high-quality product images.
- Keep image ratios consistent.
- Show material textures clearly.
- Use neutral or natural backgrounds.
- Avoid excessive decorative overlays.

### Lifestyle Photography

Show products in authentic lifestyle settings.

Prioritize:

- Natural light.
- Balinese-inspired environments.
- Organic textures.
- Editorial compositions.
- Authentic craftsmanship.

Do not use unrelated stock imagery that misrepresents the brand.

Do not invent artisan photographs or customer testimonials.

---

## 18. Performance & SEO

- Use optimized image formats such as WebP or AVIF where available.
- Lazy-load images below the fold.
- Prior
