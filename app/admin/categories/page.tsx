import Link from "next/link";
import { Plus } from "lucide-react";

import { getCategories, deleteCategory } from "@/app/actions/categories";
import { Edit2, Trash2 } from "lucide-react";
import dayjs from "dayjs";

export default async function AdminCategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-serif text-primary">Categories</h1>
        <Link href="/admin/categories/new" className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" />
          <span>Add Category</span>
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="p-4 font-medium text-primary text-sm">Category Name</th>
              <th className="p-4 font-medium text-primary text-sm">Created At</th>
              <th className="p-4 font-medium text-primary text-sm text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.length === 0 ? (
              <tr>
                <td colSpan={3} className="p-8 text-center text-primary/60 text-sm">
                  No categories found. Click "Add Category" to create one.
                </td>
              </tr>
            ) : (
              categories.map((category) => (
                <tr key={category.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="p-4 text-primary font-medium">{category.name}</td>
                  <td className="p-4 text-primary/60 text-sm">{dayjs(category.created_at).format('DD MMM YYYY')}</td>
                  <td className="p-4 text-right flex justify-end gap-2">
                    <Link href={`/admin/categories/${category.id}/edit`} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </Link>
                    <form action={deleteCategory.bind(null, category.id)}>
                      <button type="submit" className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </form>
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
