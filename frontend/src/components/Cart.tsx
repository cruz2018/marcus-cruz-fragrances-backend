
// Cart component displays the user's shopping cart with product list, quantity controls, and total price.
import React from 'react';



// Type for a single cart item
interface CartItem {
  id: string; // Unique identifier for the product
  name: string; // Product name
  image: string; // Product image URL
  price: number; // Price per unit
  quantity: number; // Quantity in cart
  size?: string; // Optional: product size/variant
}


// Props for the Cart component
interface CartProps {
  items: CartItem[]; // List of items in the cart
  onRemove: (id: string) => void; // Handler for removing an item
  onUpdateQuantity: (id: string, quantity: number) => void; // Handler for changing quantity
}


// Main Cart component
const Cart: React.FC<CartProps> = ({ items, onRemove, onUpdateQuantity }) => {
  // Calculate the total price of all items in the cart
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    // Aside: main cart container
    <aside className="w-full max-w-md mx-auto bg-white rounded-lg shadow p-8 flex flex-col min-h-[500px]">
      {/* Cart title */}
      <h2 className="text-2xl font-extrabold mb-8 tracking-tight">DIN KUNDVAGN</h2>
      {/* Cart items list or empty message */}
      <div className="flex-1">
        {items.length === 0 ? (
          <p className="text-gray-400 text-center">Din kundvagn är tom.</p>
        ) : (
          <ul>
            {items.map((item, idx) => (
              <li key={item.id} className="flex items-center py-4 border-b last:border-b-0">
                {/* Product image */}
                <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded mr-4 border" />
                <div className="flex-1">
                  <div className="font-bold text-base leading-tight">{item.name}</div>
                  {item.size && <div className="text-xs text-gray-500 mb-1">{item.size}</div>}
                  <div className="text-xs text-gray-500 mb-1">{item.price} KR</div>
                  <div className="flex items-center gap-2 mt-1">
                      {/* Quantity controls: user can increase or decrease the number of this item in the cart */}
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="w-7 h-7 border rounded text-lg flex items-center justify-center disabled:opacity-50"
                      >-</button>
                      {/* Shows the current quantity for this item */}
                      <span className="w-8 text-center">{item.quantity}</span>
                      {/* Increase quantity button: always enabled, adds one more of this item */}
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 border rounded text-lg flex items-center justify-center"
                      >+</button>
                  </div>
                    {/* Remove item button: removes this product from the cart entirely */}
                    <button
                      onClick={() => onRemove(item.id)}
                      className="text-xs text-red-500 mt-2 underline"
                    >TA BORT</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      {/* Cart total and checkout button */}
      <div className="mt-8 border-t pt-6">
        <div className="flex justify-between items-center font-bold text-lg mb-6">
          <span>Totalt</span>
          <span>{total.toLocaleString('sv-SE')} KR</span>
        </div>
        <button className="w-full bg-black text-white py-3 rounded text-base font-bold tracking-wide hover:bg-gray-800 transition">GÅ TILL KASSAN</button>
      </div>
    </aside>
  );
};


export default Cart;
