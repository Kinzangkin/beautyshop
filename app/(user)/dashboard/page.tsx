import Link from "next/link";
import { Package, User, Heart } from "lucide-react";

export default function UserDashboardPage() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-12 min-h-[60vh]">
      <h1 className="text-3xl md:text-4xl font-serif text-primary mb-8">My Account</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/orders" className="bg-white p-6 rounded-2xl shadow-sm border border-border hover:shadow-md transition-shadow flex items-center gap-4 group">
          <div className="w-12 h-12 bg-primary/5 text-primary rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-serif text-lg text-primary">Orders</h3>
            <p className="text-sm text-primary/60">View & track orders</p>
          </div>
        </Link>
        <Link href="/dashboard" className="bg-white p-6 rounded-2xl shadow-sm border border-border hover:shadow-md transition-shadow flex items-center gap-4 group">
          <div className="w-12 h-12 bg-primary/5 text-primary rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-serif text-lg text-primary">Profile</h3>
            <p className="text-sm text-primary/60">Edit personal details</p>
          </div>
        </Link>
        <Link href="/dashboard" className="bg-white p-6 rounded-2xl shadow-sm border border-border hover:shadow-md transition-shadow flex items-center gap-4 group">
          <div className="w-12 h-12 bg-primary/5 text-primary rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
            <Heart className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-serif text-lg text-primary">Wishlist</h3>
            <p className="text-sm text-primary/60">Saved products</p>
          </div>
        </Link>
      </div>

      <div className="mt-12 bg-white rounded-2xl shadow-sm border border-border p-6 md:p-8">
        <h2 className="text-2xl font-serif text-primary mb-6">Recent Orders</h2>
        <p className="text-primary/60 text-sm">You haven't placed any orders yet.</p>
        <Link href="/products" className="inline-block mt-4 px-6 py-2 border border-primary text-primary hover:bg-primary hover:text-white rounded-full font-medium transition-colors">
          Start Shopping
        </Link>
      </div>
    </div>
  );
}
