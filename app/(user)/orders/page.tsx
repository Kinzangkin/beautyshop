import Link from "next/link";

export default function OrdersPage() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-12 min-h-[60vh]">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl md:text-4xl font-serif text-primary">Active Orders</h1>
        <Link href="/orders/history" className="text-gold hover:text-primary transition-colors text-sm font-medium">View History</Link>
      </div>
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-border text-center">
        <p className="text-primary/60">No active orders found.</p>
      </div>
    </div>
  );
}
