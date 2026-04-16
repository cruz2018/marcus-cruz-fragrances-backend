// Header.tsx
// Site header component for Marcus Cruz Fragrances.
// Renders the brand, navigation links, and action buttons (account, cart).
// Uses Tailwind CSS for layout and styling.

import React from 'react';

/**
 * Header component displays the site brand, navigation menu, and action icons.
 * - Brand: "MARCUS CRUZ" (left)
 * - Navigation: Parfymer, Nyheter, Bästsäljare, Parfymguide, Journal (center, hidden on mobile)
 * - Actions: Account and Cart icons (right)
 *
 * Responsive: Navigation is hidden on small screens (md:flex)
 * Accessibility: Buttons have aria-labels for screen readers
 */
const Header = () => (
  <header className="w-full border-b bg-white">
    <div className="container mx-auto flex items-center justify-between py-4 px-2">
      {/* Brand/Logo */}
      <div className="font-bold text-xl tracking-widest">MARCUS CRUZ</div>
      {/* Navigation links (hidden on mobile) */}
      <nav className="space-x-6 hidden md:flex">
        <a href="/" className="hover:underline">Parfymer</a>
        <a href="/news" className="hover:underline">Nyheter</a>
        <a href="/bestsellers" className="hover:underline">Bästsäljare</a>
        <a href="/guide" className="hover:underline">Parfymguide</a>
        <a href="/journal" className="hover:underline">Journal</a>
      </nav>
      {/* Action buttons: Account and Cart */}
      <div className="flex items-center space-x-4">
        <button aria-label="Account" className="hover:text-gray-700">
          <span className="material-icons">person</span>
        </button>
        <button aria-label="Cart" className="hover:text-gray-700">
          <span className="material-icons">shopping_cart</span>
        </button>
      </div>
    </div>
  </header>
);

export default Header;
