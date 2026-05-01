import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { getCategoryById, updateCategory, deleteCategory } from "@/app/actions/categories";
import { notFound } from "next/navigation";

export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const category = await getCategoryById(id);

  if (!category) {
    notFound();
  }

  const updateAction = updateCategory.bind(null, id);
  const deleteAction = deleteCategory.bind(null, id);

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/categories" className="w-8 h-8 flex items-center justify-center rounded-full border border-border hover:bg-muted transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <h1 className="text-2xl font-serif text-primary">Edit Category</h1>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-border p-8 space-y-6">
        <form action={updateAction} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-primary mb-2">Category Name</label>
            <input type="text" name="name" required defaultValue={category.name} className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-colors" />
          </div>
          <div className="flex justify-between items-center pt-4 border-t border-border">
            <div className="flex gap-3 ml-auto">
              <Link href="/admin/categories" className="px-5 py-2.5 border border-border rounded-lg text-sm hover:bg-muted transition-colors">Cancel</Link>
              <button type="submit" className="px-5 py-2.5 bg-primary text-white rounded-lg text-sm hover:bg-primary/90 transition-colors">Save Changes</button>
            </div>
          </div>
        </form>
        
        <form action={deleteAction} className="pt-4 border-t border-border/50">
           <button type="submit" className="w-full py-2 border border-red-200 text-red-500 rounded-lg text-sm hover:bg-red-50 transition-colors">Delete Category</button>
        </form>
      </div>
    </div>
  );
}
