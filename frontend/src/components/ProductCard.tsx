import React from 'react';

export interface ProductCardProps {
  id: string;
  name: string;
  image: string;
  price: number;
  onAddToCart?: (id: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ id, name, image, price, onAddToCart }) => {
  return (
    <div className="bg-white rounded shadow p-4 flex flex-col items-center">
      <img src={image} alt={name} className="w-32 h-32 object-cover mb-2 rounded" />
      <h3 className="text-lg font-semibold mb-1">{name}</h3>
      <span className="text-gray-700 mb-2">{price} kr</span>
      <button
        className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
        onClick={() => onAddToCart && onAddToCart(id)}
      >
        Lägg i varukorg
      </button>
    </div>
  );
};

export default ProductCard;
