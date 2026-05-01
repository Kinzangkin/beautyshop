"use server";

import { supabaseAdmin } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";

export async function getCartItems() {
  const session = await auth();
  if (!session) return [];

  const { data, error } = await supabaseAdmin
    .from("cart_items")
    .select("*, product:products(*)")
    .eq("user_id", session.user.id);

  if (error) {
    console.error("Error fetching cart items:", error);
    return [];
  }
  return data;
}

export async function addToCart(productId: string, quantity: number = 1) {
  const session = await auth();
  if (!session) return { error: "Anda harus login untuk menambah ke keranjang." };

  const userId = session.user.id;

  // Cek apakah produk sudah ada di keranjang
  const { data: existingItem } = await supabaseAdmin
    .from("cart_items")
    .select("*")
    .eq("user_id", userId)
    .eq("product_id", productId)
    .single();

  let result;

  if (existingItem) {
    // Update quantity
    result = await supabaseAdmin
      .from("cart_items")
      .update({ quantity: existingItem.quantity + quantity })
      .eq("id", existingItem.id);
  } else {
    // Insert baru
    result = await supabaseAdmin
      .from("cart_items")
      .insert({
        user_id: userId,
        product_id: productId,
        quantity: quantity
      });
  }

  if (result.error) {
    console.error("Error adding to cart:", result.error);
    return { error: result.error.message };
  }

  revalidatePath("/cart");
  return { success: true };
}

export async function updateCartQuantity(cartItemId: string, quantity: number) {
  const session = await auth();
  if (!session) return { error: "Unauthorized" };

  if (quantity <= 0) {
    return removeFromCart(cartItemId);
  }

  const { error } = await supabaseAdmin
    .from("cart_items")
    .update({ quantity })
    .eq("id", cartItemId)
    .eq("user_id", session.user.id); // Security check

  if (error) {
    console.error("Error updating cart quantity:", error);
    return { error: error.message };
  }

  revalidatePath("/cart");
}

export async function removeFromCart(cartItemId: string) {
  const session = await auth();
  if (!session) return { error: "Unauthorized" };

  const { error } = await supabaseAdmin
    .from("cart_items")
    .delete()
    .eq("id", cartItemId)
    .eq("user_id", session.user.id); // Security check

  if (error) {
    console.error("Error removing from cart:", error);
    return { error: error.message };
  }

  revalidatePath("/cart");
}
