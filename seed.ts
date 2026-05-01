import { createClient } from "@supabase/supabase-js";
import * as dotenv from 'dotenv';
dotenv.config({ path: '.env' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error("Missing Supabase Service Role environment variables");
}

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

const DUMMY_USER_ID = "00000000-0000-0000-0000-000000000000";

async function main() {
  console.log("Seeding Database...");
  
  // 1. Seed Dummy User
  const { data: user, error: userError } = await supabaseAdmin.from("users").select("id").eq("id", DUMMY_USER_ID).single();
  if (userError && userError.code !== 'PGRST116') {
      console.error("Error checking user:", userError);
  }
  
  if (!user) {
    const { error: insUserError } = await supabaseAdmin.from("users").insert({
      id: DUMMY_USER_ID,
      name: "Dummy Customer",
      email: "dummy@customer.com",
      role: "USER"
    });
    if (insUserError) console.error("Error inserting user:", insUserError);
    else console.log("✅ Dummy user created.");
  } else {
    console.log("✅ Dummy user exists.");
  }

  // 2. Seed Categories
  const categoriesToInsert = ["Skincare", "Bodycare", "Haircare", "Fragrance"];
  const categoryIds: Record<string, string> = {};

  for (const catName of categoriesToInsert) {
    const { data: existingCat } = await supabaseAdmin.from("categories").select("id").eq("name", catName).limit(1).single();
    
    if (existingCat) {
      categoryIds[catName] = existingCat.id;
    } else {
      const { data: newCat, error: catError } = await supabaseAdmin.from("categories").insert({ name: catName }).select("id").single();
      if (newCat) categoryIds[catName] = newCat.id;
      if (catError) console.error(`Error category ${catName}:`, catError);
      else console.log(`✅ Category '${catName}' created.`);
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
      const { data: newProd, error: prodError } = await supabaseAdmin.from("products").insert(prod).select("id, price").single();
      if (newProd) {
          insertedProducts.push(newProd);
          console.log(`✅ Product '${prod.name}' created.`);
      }
      if (prodError) console.error(`Error product ${prod.name}:`, prodError);
    }
  }

  // 4. Seed Orders
  console.log("Seeding multiple orders with different statuses...");
  await supabaseAdmin.from("orders").delete().eq("user_id", DUMMY_USER_ID);

  const orderVariations = [
    { status: 'BARU', payment: 'PENDING', method: 'TRANSFER_BANK', type: 'DALAM_KOTA' },
    { status: 'DIPROSES', payment: 'DIBAYAR', method: 'E_WALLET', type: 'LUAR_KOTA' },
    { status: 'DIKIRIM', payment: 'DIBAYAR', method: 'TRANSFER_BANK', type: 'DALAM_KOTA' },
    { status: 'SELESAI', payment: 'DIBAYAR', method: 'COD', type: 'LUAR_KOTA' },
  ];

  for (const variant of orderVariations) {
    const { data: order, error: oError } = await supabaseAdmin.from("orders").insert({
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
    } else {
      console.error(`Error seeding order ${variant.status}:`, oError);
    }
  }
  console.log("✅ Varied orders created.");

  // 5. Seed Cart Items
  console.log("Checking cart...");
  await supabaseAdmin.from("cart_items").delete().eq("user_id", DUMMY_USER_ID);
  
  if (insertedProducts.length >= 3) {
    console.log("Inserting dummy cart items...");
    await supabaseAdmin.from("cart_items").insert([
      { user_id: DUMMY_USER_ID, product_id: insertedProducts[insertedProducts.length - 1].id, quantity: 1 },
    ]);
    console.log("✅ Cart items created.");
  }

  console.log("🎉 Seeding script finished.");
}

main().catch(err => console.error("Fatal error in seeder:", err));
