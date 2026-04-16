# Stage 2: Shared UI Components – Task & Test Checklist

## 1. Build Header (navigation bar)
**Task:**
- Create a Header component in `src/components`.
- Include site branding, navigation links, and icons for account/cart.
- Style with Tailwind CSS.

**Test:**
- Import Header in layout or page and verify it renders.
- Check navigation links are clickable and styled.
- Confirm responsive behavior (collapses or adapts on mobile).

---

## 2. Build Footer
**Task:**
- Create a Footer component in `src/components`.
- Add copyright, links (About, Contact, Policy), and social icons.
- Style with Tailwind CSS.

**Test:**
- Import Footer in layout or page and verify it renders at the bottom.
- Check links are clickable and styled.
- Confirm responsive layout.

---

## 3. Create HeroBanner
**Task:**
- Create a HeroBanner component in `src/components`.
- Add headline, description, and call-to-action button.
- Style with Tailwind CSS.

**Test:**
- Import HeroBanner in Home page and verify it renders.
- Check button is clickable and styled.
- Confirm text and layout match design.

---

## 4. Create ProductCard
**Task:**
- Create a ProductCard component in `src/components`.
- Display product image, name, price, and "Add to Cart" button.
- Style with Tailwind CSS.

**Test:**
- Render ProductCard with sample data and verify all fields show.
- Check button is clickable.
- Confirm responsive layout and styling.

---

## 5. Create CategorySection
**Task:**
- Create a CategorySection component in `src/components`.
- Display category name and grid/list of products.
- Style with Tailwind CSS.

**Test:**
- Render CategorySection with sample categories/products.
- Check layout adapts to different screen sizes.
- Confirm categories and products are displayed correctly.

---

## 6. Add CookieConsent component
**Task:**
- Create a CookieConsent component in `src/components`.
- Show cookie consent banner with Accept/Decline buttons.
- Style with Tailwind CSS.

**Test:**
- Render CookieConsent and verify banner appears.
- Check buttons are clickable and update consent state.
- Confirm banner hides after consent.

---

**General Test Strategy:**
- Import each component in a page/layout and verify it renders and functions as expected.
- Check responsiveness and styling.
- Optionally, use React Testing Library/Jest to test rendering and interactions.
