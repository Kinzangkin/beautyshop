"use server";

import { supabaseAdmin } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";

export async function getAdminOrders() {
  const { data, error } = await supabaseAdmin
    .from("orders")
    .select(`
      *,
      users ( name, email )
    `)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching admin orders:", error);
    return [];
  }
  return data;
}

export async function getOrderById(id: string) {
  const { data, error } = await supabaseAdmin
    .from("orders")
    .select(`
      *,
      users ( name, email ),
      order_items (
        *,
        products ( name, image_url )
      )
    `)
    .eq("id", id)
    .single();

  if (error) {
    if (error.code !== 'PGRST116') {
      console.error(`Error fetching order ${id}:`, error);
    }
    return null;
  }
  return data;
}

export async function updateOrderStatus(id: string, newStatus: string) {
  const { error } = await supabaseAdmin
    .from("orders")
    .update({ status: newStatus })
    .eq("id", id);

  if (error) {
    console.error(`Error updating order status ${id}:`, error);
    return;
  }

  revalidatePath(`/admin/orders`);
  revalidatePath(`/admin/orders/${id}`);
}

export async function confirmPayment(id: string) {
  const { error } = await supabaseAdmin
    .from("orders")
    .update({ payment_status: "DIBAYAR" })
    .eq("id", id);

  if (error) {
    console.error(`Error confirming payment for ${id}:`, error);
    return;
  }

  // CATATAN: Untuk versi lengkap, di sini juga bisa disisipkan logika pengurangan stok produk.
  revalidatePath(`/admin/orders`);
  revalidatePath(`/admin/orders/${id}`);
}
