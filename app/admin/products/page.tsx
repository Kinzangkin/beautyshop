import Link from "next/link";
import { Plus } from "lucide-react";

import { getProducts, deleteProduct } from "@/app/actions/products";
import { Edit2, Trash2 } from "lucide-react";
import Image from "next/image";

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-serif text-primary">Products</h1>
        <Link href="/admin/products/new" className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="p-4 font-medium text-primary text-sm">Product</th>
              <th className="p-4 font-medium text-primary text-sm">Category</th>
              <th className="p-4 font-medium text-primary text-sm">Price</th>
              <th className="p-4 font-medium text-primary text-sm">Stock</th>
              <th className="p-4 font-medium text-primary text-sm text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-primary/60 text-sm">
                  No products found. Click "Add Product" to create one.
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="p-4 flex items-center gap-4">
                    <div className="w-12 h-12 bg-muted rounded-lg overflow-hidden relative shrink-0">
                      {product.image_url ? (
                        <Image src={product.image_url} alt={product.name} fill className="object-cover" />
                      ) : (
                        <div className="w-full h-full bg-gray-200"></div>
                      )}
                    </div>
                    <span className="text-primary font-medium">{product.name}</span>
                  </td>
                  <td className="p-4 text-primary/60 text-sm">{product.category?.name || '-'}</td>
                  <td className="p-4 text-primary font-medium">${product.price.toFixed(2)}</td>
                  <td className="p-4 text-primary/60 text-sm">{product.stock}</td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Link href={`/admin/products/${product.id}/edit`} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </Link>
                      <form action={deleteProduct.bind(null, product.id)}>
                        <button type="submit" className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
