import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { getCategories } from "@/app/actions/categories";
import { createProduct } from "@/app/actions/products";

export default async function NewProductPage() {
  const categories = await getCategories();

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/products" className="w-8 h-8 flex items-center justify-center rounded-full border border-border hover:bg-muted transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <h1 className="text-2xl font-serif text-primary">Add New Product</h1>
      </div>

      <form action={createProduct} className="bg-white rounded-2xl shadow-sm border border-border p-8 space-y-6">
        <div>
          <label className="block text-sm font-medium text-primary mb-2">Product Name</label>
          <input type="text" name="name" required className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-colors" placeholder="e.g. Luminous Moisturizer" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-primary mb-2">Price (USD)</label>
            <input type="number" name="price" required min="0" className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-colors" placeholder="0" />
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-2">Stock</label>
            <input type="number" name="stock" required min="0" className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-colors" placeholder="0" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-primary mb-2">Category</label>
          <select name="category_id" required className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-colors bg-white">
            <option value="">Select a category...</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-primary mb-2">Product Image</label>
          <input type="file" name="image" required accept="image/*" className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-colors" />
        </div>
        <div className="flex justify-end gap-3 pt-4 border-t border-border">
          <Link href="/admin/products" className="px-5 py-2.5 border border-border rounded-lg text-sm hover:bg-muted transition-colors">Cancel</Link>
          <button type="submit" className="px-5 py-2.5 bg-primary text-white rounded-lg text-sm hover:bg-primary/90 transition-colors">Save Product</button>
        </div>
      </form>
    </div>
  );
}
