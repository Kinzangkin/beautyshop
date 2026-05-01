import { createClient } from "@supabase/supabase-js";
import * as dotenv from 'dotenv';
import bcrypt from "bcryptjs";
dotenv.config({ path: '.env' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error("Missing Supabase Service Role environment variables");
}

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

const DUMMY_USER_ID = "00000000-0000-0000-0000-000000000000";
const ADMIN_ID = "11111111-1111-1111-1111-111111111111";

async function main() {
  console.log("Seeding Database...");
  
  const hashedPassword = await bcrypt.hash("password123", 10);

  // 1. Seed Users
  // Admin
  const { data: adminUser } = await supabaseAdmin.from("users").select("id").eq("id", ADMIN_ID).single();
  if (!adminUser) {
    await supabaseAdmin.from("users").insert({
      id: ADMIN_ID,
      name: "Super Admin",
      email: "admin@luxe.com",
      password: hashedPassword,
      role: "ADMIN"
    });
    console.log("✅ Admin user created (admin@luxe.com / password123)");
  }

  // Dummy Customer
  const { data: user } = await supabaseAdmin.from("users").select("id").eq("id", DUMMY_USER_ID).single();
  if (!user) {
    await supabaseAdmin.from("users").insert({
      id: DUMMY_USER_ID,
      name: "Dummy Customer",
      email: "dummy@customer.com",
      password: hashedPassword,
      role: "USER"
    });
    console.log("✅ Dummy user created (dummy@customer.com / password123)");
  }

  // 2. Seed Categories
  const categoriesToInsert = ["Skincare", "Bodycare", "Haircare", "Fragrance"];
  const categoryIds: Record<string, string> = {};

  for (const catName of categoriesToInsert) {
    const { data: existingCat } = await supabaseAdmin.from("categories").select("id").eq("name", catName).limit(1).single();
    if (existingCat) {
      categoryIds[catName] = existingCat.id;
    } else {
      const { data: newCat } = await supabaseAdmin.from("categories").insert({ name: catName }).select("id").single();
      if (newCat) categoryIds[catName] = newCat.id;
    }
  }

  // 3. Seed Products
  const productsToInsert = [
    { name: "Luminous Moisturizer", price: 48, stock: 120, category_id: categoryIds["Skincare"], image_url: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&auto=format&fit=crop&q=80" },
    { name: "Radiance Serum", price: 65, stock: 85, category_id: categoryIds["Skincare"], image_url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=80" },
    { name: "Silk Body Wash", price: 38, stock: 200, category_id: categoryIds["Bodycare"], image_url: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&auto=format&fit=crop&q=80" }
  ];

  const insertedProducts: { id: string, price: number }[] = [];
  for (const prod of productsToInsert) {
    const { data: existingProd } = await supabaseAdmin.from("products").select("id, price").eq("name", prod.name).limit(1).single();
    if (existingProd) {
      insertedProducts.push(existingProd);
    } else {
      const { data: newProd } = await supabaseAdmin.from("products").insert(prod).select("id, price").single();
      if (newProd) insertedProducts.push(newProd);
    }
  }

  // 4. Seed Orders
  console.log("Seeding multiple orders...");
  await supabaseAdmin.from("orders").delete().eq("user_id", DUMMY_USER_ID);

  const orderVariations = [
    { status: 'BARU', payment: 'PENDING', method: 'TRANSFER_BANK', type: 'DALAM_KOTA' },
    { status: 'DIPROSES', payment: 'DIBAYAR', method: 'E_WALLET', type: 'LUAR_KOTA' },
    { status: 'DIKIRIM', payment: 'DIBAYAR', method: 'TRANSFER_BANK', type: 'DALAM_KOTA' },
    { status: 'SELESAI', payment: 'DIBAYAR', method: 'COD', type: 'LUAR_KOTA' },
  ];

  for (const variant of orderVariations) {
    const { data: order } = await supabaseAdmin.from("orders").insert({
      user_id: DUMMY_USER_ID,
      total: (insertedProducts[0]?.price || 0) + (insertedProducts[1]?.price || 0),
      status: variant.status,
      payment_status: variant.payment,
      payment_method: variant.method,
      shipping_address: `Alamat Pembeli untuk status ${variant.status}`,
      shipping_type: variant.type,
      shipping_cost: 10
    }).select("id").single();

    if (order) {
      await supabaseAdmin.from("order_items").insert([
        { order_id: order.id, product_id: insertedProducts[0].id, quantity: 1, price: insertedProducts[0].price },
        { order_id: order.id, product_id: insertedProducts[1].id, quantity: 1, price: insertedProducts[1].price }
      ]);
    }
  }

  // 5. Seed Cart
  await supabaseAdmin.from("cart_items").delete().eq("user_id", DUMMY_USER_ID);
  if (insertedProducts.length > 0) {
    await supabaseAdmin.from("cart_items").insert({
      user_id: DUMMY_USER_ID,
      product_id: insertedProducts[0].id,
      quantity: 1
    });
  }

  console.log("🎉 Seeding script finished.");
}

main().catch(err => console.error("Fatal error in seeder:", err));
