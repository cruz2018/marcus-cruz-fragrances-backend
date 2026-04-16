"use client";
import React, { useState } from 'react';
 import Cart from '../../components/Cart';

const initialItems = [
  {
    id: '1',
    name: 'NOBLE ECLAT',
    image: 'https://via.placeholder.com/64',
    price: 360,
    quantity: 1,
    size: '50ml',
  },
  {
    id: '2',
    name: 'DEWY DESERT',
    image: 'https://via.placeholder.com/64',
    price: 360,
    quantity: 1,
    size: '50ml',
  },
];

export default function CartTestPage() {
  const [items, setItems] = useState(initialItems);

  const handleRemove = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
    ));
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <Cart items={items} onRemove={handleRemove} onUpdateQuantity={handleUpdateQuantity} />
    </main>
  );
}
