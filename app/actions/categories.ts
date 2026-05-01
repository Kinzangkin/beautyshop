"use server";

import { supabaseAdmin } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function getCategories() {
  const { data, error } = await supabaseAdmin
    .from("categories")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
  return data;
}

export async function getCategoryById(id: string) {
  const { data, error } = await supabaseAdmin
    .from("categories")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching category:", error);
    return null;
  }
  return data;
}

export async function createCategory(formData: FormData) {
  const name = formData.get("name") as string;
  if (!name) {
    console.error("Category name is required");
    return;
  }

  const { error } = await supabaseAdmin
    .from("categories")
    .insert({ name });

  if (error) {
    console.error("Error creating category:", error);
    return;
  }

  revalidatePath("/admin/categories");
  redirect("/admin/categories");
}

export async function updateCategory(id: string, formData: FormData) {
  const name = formData.get("name") as string;
  if (!name) {
    console.error("Category name is required");
    return;
  }

  const { error } = await supabaseAdmin
    .from("categories")
    .update({ name })
    .eq("id", id);

  if (error) {
    console.error("Error updating category:", error);
    return;
  }

  revalidatePath("/admin/categories");
  redirect("/admin/categories");
}

export async function deleteCategory(id: string) {
  const { error } = await supabaseAdmin
    .from("categories")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Error deleting category:", error);
    return;
  }

  revalidatePath("/admin/categories");
}
