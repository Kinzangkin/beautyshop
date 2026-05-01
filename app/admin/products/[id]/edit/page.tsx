import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { getCategories } from "@/app/actions/categories";
import { getProductById, updateProduct, deleteProduct } from "@/app/actions/products";
import { notFound } from "next/navigation";
import Image from "next/image";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(id);
  const categories = await getCategories();

  if (!product) {
    notFound();
  }

  const updateAction = updateProduct.bind(null, id);
  const deleteAction = deleteProduct.bind(null, id);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/products" className="w-8 h-8 flex items-center justify-center rounded-full border border-border hover:bg-muted transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <h1 className="text-2xl font-serif text-primary">Edit Product</h1>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-border p-8 space-y-6">
        <form action={updateAction} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-primary mb-2">Product Name</label>
            <input type="text" name="name" required defaultValue={product.name} className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-colors" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-primary mb-2">Price (USD)</label>
              <input type="number" name="price" required min="0" defaultValue={product.price} className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-primary mb-2">Stock</label>
              <input type="number" name="stock" required min="0" defaultValue={product.stock} className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-colors" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-2">Category</label>
            <select name="category_id" required defaultValue={product.category_id} className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-colors bg-white">
              <option value="">Select a category...</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-primary mb-2">Product Image</label>
            {product.image_url && (
              <div className="mb-4 relative w-32 h-32 rounded-xl overflow-hidden border border-border">
                 <Image src={product.image_url} alt="Current image" fill className="object-cover" />
              </div>
            )}
            <input type="file" name="image" accept="image/*" className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-colors" />
            <p className="text-xs text-primary/40 mt-2">Leave empty to keep current image</p>
          </div>
          <div className="flex justify-between items-center pt-4 border-t border-border">
             <div className="flex gap-3 ml-auto">
              <Link href="/admin/products" className="px-5 py-2.5 border border-border rounded-lg text-sm hover:bg-muted transition-colors">Cancel</Link>
              <button type="submit" className="px-5 py-2.5 bg-primary text-white rounded-lg text-sm hover:bg-primary/90 transition-colors">Save Changes</button>
            </div>
          </div>
        </form>

        <form action={deleteAction} className="pt-4 border-t border-border/50">
           <button type="submit" className="w-full py-2 border border-red-200 text-red-500 rounded-lg text-sm hover:bg-red-50 transition-colors">Delete Product</button>
        </form>
      </div>
    </div>
  );
}
