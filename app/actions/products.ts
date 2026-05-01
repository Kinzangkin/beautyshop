"use server";

import { supabaseAdmin } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function getProducts() {
  const { data, error } = await supabaseAdmin
    .from("products")
    .select("*, category:categories(name)")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching products:", error);
    return [];
  }
  return data;
}

export async function getProductById(id: string) {
  const { data, error } = await supabaseAdmin
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching product:", error);
    return null;
  }
  return data;
}

export async function createProduct(formData: FormData) {
  const name = formData.get("name") as string;
  const price = parseInt(formData.get("price") as string);
  const stock = parseInt(formData.get("stock") as string);
  const category_id = formData.get("category_id") as string;
  const image = formData.get("image") as File;

  if (!name || isNaN(price) || isNaN(stock) || !category_id || !image || image.size === 0) {
    console.error("All fields are required");
    return;
  }

  // 1. Upload file ke Supabase Storage (bucket: 'products')
  const fileExt = image.name.split('.').pop();
  const fileName = `${Math.random()}.${fileExt}`;
  const filePath = `images/${fileName}`;

  const { error: uploadError } = await supabaseAdmin.storage
    .from('products')
    .upload(filePath, image);

  if (uploadError) {
    console.error("Error uploading image:", uploadError);
    return;
  }

  // 2. Dapatkan URL publik dari file yang baru diupload
  const { data: publicUrlData } = supabaseAdmin.storage
    .from('products')
    .getPublicUrl(filePath);

  const imageUrl = publicUrlData.publicUrl;

  // 3. Simpan data produk ke database
  const { error: insertError } = await supabaseAdmin
    .from("products")
    .insert({
      name,
      price,
      stock,
      category_id,
      image_url: imageUrl
    });

  if (insertError) {
    console.error("Error creating product:", insertError);
    return;
  }

  revalidatePath("/admin/products");
  revalidatePath("/products");
  revalidatePath("/");
  redirect("/admin/products");
}

export async function updateProduct(id: string, formData: FormData) {
  const name = formData.get("name") as string;
  const price = parseInt(formData.get("price") as string);
  const stock = parseInt(formData.get("stock") as string);
  const category_id = formData.get("category_id") as string;
  const image = formData.get("image") as File;

  if (!name || isNaN(price) || isNaN(stock) || !category_id) {
    console.error("Required fields are missing");
    return;
  }

  let imageUrl = undefined;

  // Jika user mengunggah gambar baru
  if (image && image.size > 0) {
    const fileExt = image.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `images/${fileName}`;

    const { error: uploadError } = await supabaseAdmin.storage
      .from('products')
      .upload(filePath, image);

    if (!uploadError) {
      const { data: publicUrlData } = supabaseAdmin.storage
        .from('products')
        .getPublicUrl(filePath);
      imageUrl = publicUrlData.publicUrl;
    }
  }

  const updateData: any = { name, price, stock, category_id };
  if (imageUrl) {
    updateData.image_url = imageUrl;
  }

  const { error } = await supabaseAdmin
    .from("products")
    .update(updateData)
    .eq("id", id);

  if (error) {
    console.error("Error updating product:", error);
    return;
  }

  revalidatePath("/admin/products");
  revalidatePath("/products");
  revalidatePath("/");
  redirect("/admin/products");
}

export async function deleteProduct(id: string) {
  const { error } = await supabaseAdmin
    .from("products")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Error deleting product:", error);
    return;
  }

  revalidatePath("/admin/products");
  revalidatePath("/products");
  revalidatePath("/");
}
