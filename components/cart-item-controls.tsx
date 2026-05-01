'use client';

import { Minus, Plus, Trash2 } from "lucide-react";
import { updateCartQuantity, removeFromCart } from "@/app/actions/cart";
import { useState } from "react";

export default function CartItemControls({ itemId, initialQuantity }: { itemId: string, initialQuantity: number }) {
  const [isUpdating, setIsUpdating] = useState(false);

  const handleUpdate = async (newQuantity: number) => {
    setIsUpdating(true);
    await updateCartQuantity(itemId, newQuantity);
    setIsUpdating(false);
  };

  const handleRemove = async () => {
    if (confirm("Remove this item from cart?")) {
      setIsUpdating(true);
      await removeFromCart(itemId);
      setIsUpdating(false);
    }
  };

  return (
    <>
      <button 
        onClick={handleRemove}
        disabled={isUpdating}
        className="absolute top-0 right-0 text-primary/40 hover:text-red-500 transition-colors disabled:opacity-50"
      >
        <Trash2 className="w-5 h-5" />
      </button>

      <div className="flex items-center gap-4 bg-white border border-border rounded-full px-4 py-2 w-32 justify-between">
        <button 
          onClick={() => handleUpdate(initialQuantity - 1)}
          disabled={isUpdating}
          className="text-primary/60 hover:text-primary disabled:opacity-50"
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="font-medium text-sm">{initialQuantity}</span>
        <button 
          onClick={() => handleUpdate(initialQuantity + 1)}
          disabled={isUpdating}
          className="text-primary/60 hover:text-primary disabled:opacity-50"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </>
  );
}
