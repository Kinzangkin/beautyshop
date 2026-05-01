import { getProducts } from "@/app/actions/products";
import { getCategories } from "@/app/actions/categories";
import ProductsClient from "@/components/products-client";

export default async function ProductsPage() {
  const products = await getProducts();
  const dbCategories = await getCategories();
  
  // Format categories list, ensuring "All" is at the top
  const categories = ["All", ...dbCategories.map(c => c.name)];

  return <ProductsClient products={products} categories={categories} />;
}
