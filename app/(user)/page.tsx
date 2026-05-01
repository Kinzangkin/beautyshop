import Image from "next/image";
import Link from "next/link";
import { Play, ChevronRight, ChevronLeft } from "lucide-react";
import ProductCard from "@/components/product-card";
import { getProducts } from "@/app/actions/products";

export default async function Home() {
  const products = await getProducts();
  const heroProducts = products.slice(0, 4);
  const featuredProducts = products.slice(4, 8);

  return (
    <div className="flex flex-col w-full ">
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[90vh] min-h-[600px] flex flex-col items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2070&auto=format&fit=crop"
            alt="Hero Background"
            fill
            className="object-cover object-top"
            priority
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        
        <div className="relative z-10 text-center px-4 -mt-32 md:-mt-20">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white drop-shadow-lg max-w-4xl leading-tight">
            Beauty at its <br /> finest
          </h1>
        </div>

        {/* Hero Product Overlap */}
        <div className="absolute -bottom-16 md:-bottom-32 left-0 w-full z-20 pl-4 md:px-8">
          <div className="container mx-auto max-w-5xl">
            <div className="flex md:grid md:grid-cols-4 gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory pb-6 pr-4 md:pb-0 md:pr-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {heroProducts.map((product) => (
                <div key={product.id} className="w-[55vw] sm:w-[40vw] shrink-0 md:w-auto snap-center bg-white rounded-2xl p-2 shadow-2xl">
                  <ProductCard 
                    id={product.id}
                    name={product.name}
                    price={product.price}
                    image={product.image_url || "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1000&auto=format&fit=crop"}
                    category={product.category?.name || "Uncategorized"}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMMITMENT SECTION */}
      <section className="pt-32 md:pt-48 pb-20 px-4 md:px-8 bg-background">
        <div className="container mx-auto text-center max-w-4xl flex flex-col items-center">
          <h2 className="text-3xl md:text-5xl font-serif leading-tight text-primary mb-12">
            At LUXE BEAUTÉ, we are dedicated to providing exceptional beauty products and ensuring customer satisfaction.
          </h2>
          <div className="w-48 h-64 md:w-64 md:h-80 relative mb-16">
            <Image 
              src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1000&auto=format&fit=crop"
              alt="Dedication product"
              fill
              className="object-cover rounded-lg"
            />
          </div>

          <div className="bg-[#FFF8EE] rounded-3xl p-8 md:p-16 w-full flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/3 relative h-64">
              <Image 
                 src="https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=1000&auto=format&fit=crop"
                 alt="Hands holding products"
                 fill
                 className="object-contain"
              />
            </div>
            <div className="w-full md:w-2/3 text-left">
              <h3 className="text-4xl font-serif mb-8 text-primary">Our Commitment<br/>to Customer</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <span className="text-gold font-serif text-xl block mb-2">01</span>
                  <p className="text-sm text-primary/70">Formulated utilizing strictly naturally-derived, plant-based materials.</p>
                </div>
                <div>
                  <span className="text-gold font-serif text-xl block mb-2">02</span>
                  <p className="text-sm text-primary/70">Cruelty-free guarantee, making no sacrifices to animals.</p>
                </div>
                <div>
                  <span className="text-gold font-serif text-xl block mb-2">03</span>
                  <p className="text-sm text-primary/70">Comprehensive distribution channels to meet user expectations.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS (Experience the Essence) */}
      <section className="py-20 px-4 md:px-8 bg-background">
        <div className="container mx-auto">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-4xl md:text-5xl font-serif max-w-sm text-primary leading-tight">
              Experience the Essence of True Beauty.
            </h2>
            <div className="hidden md:flex gap-4">
              <button className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
             {featuredProducts.map((product) => (
                <ProductCard 
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  image={product.image_url || "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1000&auto=format&fit=crop"}
                  category={product.category?.name || "Uncategorized"}
                />
             ))}
          </div>
        </div>
      </section>

      {/* 4. BRAND STORY COLLAGE */}
      <section className="py-20 px-4 md:px-8 bg-background">
        <div className="container mx-auto">
          <div className="flex justify-between items-start mb-16">
            <h2 className="text-4xl md:text-5xl font-serif max-w-lg text-primary leading-tight">
              At LUXE BEAUTÉ, we're committed to providing top-tier beauty products and ensuring client satisfaction.
            </h2>
            <p className="hidden md:block max-w-xs text-sm text-primary/70 text-right mt-4">
              Discover nature's best with our products, meticulously crafted for your care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-auto md:h-[400px]">
            <div className="relative h-64 md:h-full rounded-2xl overflow-hidden">
               <Image src="https://images.unsplash.com/photo-1507504031003-b417219a0fde?q=80&w=1000&auto=format&fit=crop" alt="Water texture" fill className="object-cover" />
            </div>
            <div className="relative h-[400px] md:h-full rounded-2xl overflow-hidden md:-mt-10 md:mb-10 shadow-2xl z-10">
               <Image src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1000&auto=format&fit=crop" alt="Serum bottle" fill className="object-cover" />
            </div>
            <div className="relative h-64 md:h-full rounded-2xl overflow-hidden flex flex-col gap-4">
               <div className="relative h-1/2 w-full rounded-2xl overflow-hidden">
                  <Image src="https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=1000&auto=format&fit=crop" alt="Ingredients" fill className="object-cover" />
               </div>
               <div className="relative h-1/2 w-full rounded-2xl overflow-hidden">
                  <Image src="https://images.unsplash.com/photo-1507290439931-a861b5a38200?q=80&w=1000&auto=format&fit=crop" alt="Flowers" fill className="object-cover" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PROMO VIDEO / DISCOVER RADIANCE */}
      <section className="py-20 px-4 md:px-8 bg-background">
        <div className="container mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-1/2 relative aspect-4/3 rounded-3xl overflow-hidden group cursor-pointer">
            <Image 
              src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1000&auto=format&fit=crop"
              alt="Video thumbnail"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <Play className="w-6 h-6 ml-1" fill="currentColor" />
              </div>
            </div>
          </div>
          
          <div className="w-full md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-12">Discover the<br/>Radiance Within</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
              <div>
                <span className="text-gold font-medium mb-2 block">01</span>
                <h4 className="font-serif text-lg mb-2">Eco-friendly</h4>
                <p className="text-sm text-primary/70">Our products feature thoughtfully selected packaging materials mindful of the planet.</p>
              </div>
              <div>
                <span className="text-gold font-medium mb-2 block">02</span>
                <h4 className="font-serif text-lg mb-2">Supported by Science</h4>
                <p className="text-sm text-primary/70">Formulated alongside dermatologists, validating our formulas through rigor.</p>
              </div>
              <div>
                <span className="text-gold font-medium mb-2 block">03</span>
                <h4 className="font-serif text-lg mb-2">Handcrafted Tradition</h4>
                <p className="text-sm text-primary/70">We blend the purest traditions of creating cosmetics with leading edge tech.</p>
              </div>
              <div>
                <span className="text-gold font-medium mb-2 block">04</span>
                <h4 className="font-serif text-lg mb-2">Formulated by Experts</h4>
                <p className="text-sm text-primary/70">We focus strictly on the essentials for your skincare, nothing more or less.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CATEGORY SHOWCASE */}
      <section className="py-20 px-4 md:px-8 bg-background">
        <div className="container mx-auto">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-4xl md:text-5xl font-serif max-w-sm text-primary leading-tight">
              Discover the Heart of Authentic Beauty
            </h2>
            <div className="hidden md:flex gap-4">
              <button className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="group cursor-pointer">
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-6">
                <Image src="https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=1000&auto=format&fit=crop" alt="Category 1" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <h3 className="font-serif text-xl mb-2 text-primary">Everyday Essentials</h3>
              <p className="text-sm text-primary/70">Discover our collection of daily must-haves.</p>
            </div>
            <div className="group cursor-pointer">
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-6">
                <Image src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1000&auto=format&fit=crop" alt="Category 2" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <h3 className="font-serif text-xl mb-2 text-primary">Radiant Skin Series</h3>
              <p className="text-sm text-primary/70">Achieve glowing perfection with our targeted serums.</p>
            </div>
            <div className="group cursor-pointer">
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-6">
                <Image src="https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=1000&auto=format&fit=crop" alt="Category 3" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <h3 className="font-serif text-xl mb-2 text-primary">Natural Botanicals</h3>
              <p className="text-sm text-primary/70">Harnessing the power of pure plant extracts.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section className="py-24 px-4 md:px-8 bg-[#FFF8EE]">
        <div className="container mx-auto flex flex-col md:flex-row gap-16">
          <div className="w-full md:w-1/3">
            <h2 className="text-4xl md:text-5xl font-serif text-primary leading-tight">Common Queries<br/>Answered</h2>
          </div>
          <div className="w-full md:w-2/3 max-w-2xl">
             <div className="space-y-6">
               {[
                 { q: "What products do you offer?", a: "We offer a diverse range of skincare and bodycare products formulated for all skin types." },
                 { q: "Are your products vegan?", a: "Yes, all our products are 100% vegan and cruelty-free." },
                 { q: "Do you offer sustainable packaging?", a: "We are committed to the planet. All packaging uses recyclable materials." },
                 { q: "Are there parabens or chemicals?", a: "No, we strictly avoid harmful chemicals, focusing on natural formulations." },
               ].map((faq, i) => (
                 <div key={i} className="border-b border-primary/20 pb-6">
                   <h4 className="font-serif text-xl text-primary mb-3 cursor-pointer hover:text-gold transition-colors">{faq.q}</h4>
                   <p className="text-primary/70 text-sm leading-relaxed">{faq.a}</p>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
