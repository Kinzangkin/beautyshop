import Image from "next/image";
import Link from "next/link";
import { getCartItems } from "@/app/actions/cart";
import CartItemControls from "@/components/cart-item-controls";

export default async function CartPage() {
  const cartItems = await getCartItems();
  
  const subtotal = cartItems.reduce((total, item) => {
    return total + (item.product?.price || 0) * item.quantity;
  }, 0);

  return (
    <div className="container mx-auto px-4 md:px-8 py-12 mt-10 min-h-[60vh]">
      <h1 className="text-4xl md:text-5xl font-serif text-primary mb-12">Your Cart</h1>
      
      {cartItems.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-primary/60 mb-6">Your cart is currently empty.</p>
          <Link href="/products" className="inline-block bg-primary text-white px-8 py-3 rounded-full hover:bg-primary/90 transition-colors">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="flex-1">
            <div className="space-y-8">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-6 border-b border-border pb-8 relative">
                  <div className="w-24 h-32 md:w-32 md:h-40 bg-muted/30 rounded-xl relative flex items-center justify-center overflow-hidden">
                    {item.product?.image_url ? (
                      <Image 
                        src={item.product.image_url}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200"></div>
                    )}
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="pr-10">
                      <h3 className="font-serif text-lg md:text-xl text-primary">{item.product?.name || "Product Unavailable"}</h3>
                      <p className="text-sm text-primary/60 mt-1">Price: ${item.product?.price?.toFixed(2) || "0.00"}</p>
                    </div>
                    
                    <div className="flex justify-between items-end">
                      <CartItemControls itemId={item.id} initialQuantity={item.quantity} />
                      <p className="font-serif text-xl text-primary">
                        ${((item.product?.price || 0) * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-[400px]">
            <div className="bg-[#FFF8EE] rounded-2xl p-8 sticky top-28">
              <h2 className="text-2xl font-serif text-primary mb-6">Order Summary</h2>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-primary/70">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-primary/70">
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className="border-t border-primary/10 pt-4 flex justify-between font-serif text-xl text-primary">
                  <span>Total</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
              </div>
              <Link href="/checkout" className="block w-full bg-primary text-white text-center py-4 rounded-full font-medium tracking-wide hover:bg-primary/90 transition-colors">
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
