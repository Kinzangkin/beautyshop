import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  isNew?: boolean;
}

export default function ProductCard({ id, name, price, image, category, isNew }: ProductCardProps) {
  return (
    <Link href={`/products/${id}`} className="group block">
      <div className="bg-[#FFF8EE] rounded-2xl aspect-3/4 relative mb-4 flex items-center justify-center overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
        {isNew && (
          <span className="absolute top-4 left-4 bg-white px-2 py-1 text-[10px] font-semibold uppercase tracking-wider rounded text-primary shadow-sm z-10">
            New
          </span>
        )}
        <Image 
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
        />
      </div>
      <div className="space-y-1">
        <span className="text-[10px] text-gold font-bold uppercase tracking-widest">{category}</span>
        <h3 className="font-serif text-lg text-primary group-hover:text-gold transition-colors truncate">
          {name}
        </h3>
        <p className="text-primary font-medium">${price.toFixed(2)}</p>
      </div>
    </Link>
  );
}
