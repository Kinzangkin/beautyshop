import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createCategory } from "@/app/actions/categories";

export default function NewCategoryPage() {
  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/categories" className="w-8 h-8 flex items-center justify-center rounded-full border border-border hover:bg-muted transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <h1 className="text-2xl font-serif text-primary">Add New Category</h1>
      </div>

      <form action={createCategory} className="bg-white rounded-2xl shadow-sm border border-border p-8 space-y-6">
        <div>
          <label className="block text-sm font-medium text-primary mb-2">Category Name</label>
          <input type="text" name="name" required className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-colors" placeholder="e.g. Skincare" />
        </div>
        <div className="flex justify-end gap-3 pt-4 border-t border-border">
          <Link href="/admin/categories" className="px-5 py-2.5 border border-border rounded-lg text-sm hover:bg-muted transition-colors">Cancel</Link>
          <button type="submit" className="px-5 py-2.5 bg-primary text-white rounded-lg text-sm hover:bg-primary/90 transition-colors">Save Category</button>
        </div>
      </form>
    </div>
  );
}
