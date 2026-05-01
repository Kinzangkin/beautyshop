export default function CheckoutPage() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-12 min-h-[60vh]">
      <h1 className="text-3xl md:text-4xl font-serif text-primary mb-8 text-center">Checkout</h1>
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-border">
        <h2 className="text-xl font-serif text-primary mb-6">Shipping Information</h2>
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-sm text-primary/70 mb-1">First Name</label>
                <input type="text" className="w-full px-3 py-2 border border-border rounded-md" />
             </div>
             <div>
                <label className="block text-sm text-primary/70 mb-1">Last Name</label>
                <input type="text" className="w-full px-3 py-2 border border-border rounded-md" />
             </div>
          </div>
          <div>
            <label className="block text-sm text-primary/70 mb-1">Address</label>
            <input type="text" className="w-full px-3 py-2 border border-border rounded-md" />
          </div>
          <div>
            <label className="block text-sm text-primary/70 mb-1">Payment Method</label>
            <select className="w-full px-3 py-2 border border-border rounded-md">
              <option>Bank Transfer</option>
              <option>Credit Card</option>
            </select>
          </div>
          <button type="button" className="w-full mt-6 bg-primary text-white py-3 rounded-full hover:bg-primary/90 transition-colors">
            Place Order
          </button>
        </form>
      </div>
    </div>
  );
}
