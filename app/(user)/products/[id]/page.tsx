import { getProductById } from "@/app/actions/products";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import AddToCartButton from "@/components/add-to-cart-button";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  const imageUrl = product.image_url || "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=80";

  return (
    <div className="container mx-auto px-4 md:px-8 py-12 mt-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-primary/60 mb-10">
        <Link href="/" className="hover:text-gold transition-colors">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-gold transition-colors">Products</Link>
        <span>/</span>
        <span className="text-primary">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {/* Image Section */}
        <div className="space-y-4">
          <div className="relative aspect-square bg-muted/30 rounded-2xl overflow-hidden">
            <Image
              src={imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Info Section */}
        <div className="flex flex-col justify-center">
          <span className="text-gold text-sm font-semibold uppercase tracking-widest mb-3">Produk</span>
          <h1 className="text-4xl md:text-5xl font-serif text-primary leading-tight mb-4">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-4 h-4 text-gold" fill="#C5A059" />
              ))}
            </div>
            <span className="text-sm text-primary/60">(0 reviews)</span>
          </div>

          <p className="text-2xl font-serif text-primary mb-6">${product.price.toFixed(2)}</p>

          <p className="text-primary/70 text-sm leading-relaxed mb-8">
            Experience the luxury of {product.name}. Formulated with the finest ingredients to provide exceptional results and elevate your daily routine.
          </p>

          {/* Quantity & Add to Cart (Client Component) */}
          <AddToCartButton productId={product.id} />

          <Link href="/checkout" className="block w-full text-center py-3 px-6 border border-primary text-primary rounded-full hover:bg-primary hover:text-white transition-colors font-medium">
            Buy Now
          </Link>

          {/* Details */}
          <div className="mt-10 pt-8 border-t border-border space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-primary/60">Stock</span>
              <span className="font-medium">{product.stock > 0 ? `${product.stock} units left` : <span className="text-red-500">Out of Stock</span>}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
