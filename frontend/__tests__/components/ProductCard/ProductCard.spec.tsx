// ProductCard.spec.tsx
// Unit tests for the ProductCard component.
// Tests rendering of product details, add-to-cart handler, and edge cases.
// Ensures ProductCard displays all expected content and behaves correctly.

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import type { ProductCardProps } from '../../../src/components/ProductCard';
import ProductCard from '../../../src/components/ProductCard';

// Test suite for ProductCard component

describe('ProductCard', () => {
  // Mock product data for tests
  const mockProduct: ProductCardProps = {
    id: '1',
    name: 'Test Product',
    image: 'https://via.placeholder.com/150',
    price: 199,
    onAddToCart: jest.fn(),
  };

  // Test: ProductCard renders all product details
  it('renders product details', () => {
    render(<ProductCard {...mockProduct} />);
    // Check for product name, price, image, and button
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('199 kr')).toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAttribute('src', mockProduct.image);
    expect(screen.getByRole('img')).toHaveAttribute('alt', mockProduct.name);
    expect(screen.getByRole('button', { name: /lägg i varukorg/i })).toBeInTheDocument();
  });

  // Test: ProductCard calls onAddToCart when button is clicked
  it('calls onAddToCart when button is clicked', () => {
    render(<ProductCard {...mockProduct} />);
    // Simulate add-to-cart button click
    const button = screen.getByRole('button', { name: /lägg i varukorg/i });
    fireEvent.click(button);
    expect(mockProduct.onAddToCart).toHaveBeenCalledWith('1');
  });
});
