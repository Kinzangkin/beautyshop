'use client';

import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { addToCart } from "@/app/actions/cart";

export default function AddToCartButton({ productId }: { productId: string }) {
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const decrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const increase = () => {
    setQuantity(quantity + 1);
  };

  const handleAddToCart = async () => {
    setIsLoading(true);
    await addToCart(productId, quantity);
    setIsLoading(false);
    // Optional: Tampilkan toast notification
    alert("Ditambahkan ke keranjang!");
  };

  return (
    <div className="flex items-center gap-4 mb-6">
      <div className="flex items-center border border-border rounded-full px-4 py-2 gap-4">
        <button 
          onClick={decrease}
          disabled={isLoading}
          className="text-primary/60 hover:text-primary font-semibold w-6 text-center"
        >
          -
        </button>
        <span className="font-medium text-sm w-4 text-center">{quantity}</span>
        <button 
          onClick={increase}
          disabled={isLoading}
          className="text-primary/60 hover:text-primary font-semibold w-6 text-center"
        >
          +
        </button>
      </div>
      <button 
        onClick={handleAddToCart}
        disabled={isLoading}
        className="flex-1 flex items-center justify-center gap-3 bg-primary text-white py-3 px-6 rounded-full hover:bg-primary/90 transition-colors font-medium disabled:opacity-50"
      >
        <ShoppingBag className="w-5 h-5" />
        {isLoading ? "Adding..." : "Add to Cart"}
      </button>
    </div>
  );
}
