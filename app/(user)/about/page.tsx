import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section */}
      <section className="relative w-full h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=2070&auto=format&fit=crop"
            alt="About LUXE BEAUTÉ"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]" />
        </div>
        
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-serif text-white drop-shadow-xl mb-4">
            Our Story
          </h1>
          <p className="text-white/90 text-lg md:text-xl font-medium tracking-widest uppercase">
            Essence of Pure Radiance
          </p>
        </div>
      </section>

      {/* 2. Philosophy Section */}
      <section className="py-24 px-4 md:px-8 bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <span className="text-gold font-bold uppercase tracking-[0.3em] text-sm">The Philosophy</span>
              <h2 className="text-4xl md:text-5xl font-serif text-primary leading-tight">
                Beauty that breathes with nature.
              </h2>
              <p className="text-primary/70 leading-relaxed text-lg">
                Founded in 2024, LUXE BEAUTÉ was born from a simple yet profound realization: that true beauty doesn't need to be forced; it only needs to be nurtured. We believe that the most effective skincare comes from the earth, not a laboratory.
              </p>
              <p className="text-primary/70 leading-relaxed text-lg">
                Our mission is to provide premium, plant-based beauty solutions that respect both your skin and our planet. Every drop of our serum and every touch of our moisturizer is a testament to our dedication to purity and luxury.
              </p>
            </div>
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <Image 
                src="https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=1000&auto=format&fit=crop"
                alt="Brand philosophy"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Values Section */}
      <section className="py-24 px-4 md:px-8 bg-[#FFF8EE]">
        <div className="container mx-auto text-center mb-16">
          <span className="text-gold font-bold uppercase tracking-[0.3em] text-sm mb-4 block">Our Values</span>
          <h2 className="text-4xl md:text-5xl font-serif text-primary">What we stand for</h2>
        </div>

        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mb-4">
              <div className="w-10 h-10 border border-gold rounded-full flex items-center justify-center text-gold font-serif text-xl">1</div>
            </div>
            <h3 className="text-2xl font-serif text-primary">100% Botanical</h3>
            <p className="text-primary/60">We source only the finest plant-based ingredients from sustainable farms across the globe.</p>
          </div>
          
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mb-4">
               <div className="w-10 h-10 border border-gold rounded-full flex items-center justify-center text-gold font-serif text-xl">2</div>
            </div>
            <h3 className="text-2xl font-serif text-primary">Ethically Sourced</h3>
            <p className="text-primary/60">Fair trade practices and ethical sourcing are at the core of our supply chain management.</p>
          </div>

          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mb-4">
               <div className="w-10 h-10 border border-gold rounded-full flex items-center justify-center text-gold font-serif text-xl">3</div>
            </div>
            <h3 className="text-2xl font-serif text-primary">Minimalist Design</h3>
            <p className="text-primary/60">Our packaging is designed to be as beautiful as it is sustainable, using minimal plastic.</p>
          </div>
        </div>
      </section>

      {/* 4. CTA Section */}
      <section className="py-32 px-4 md:px-8 bg-background overflow-hidden relative">
        <div className="container mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif text-primary mb-8 max-w-4xl mx-auto leading-tight">
            Ready to experience the luxury of nature?
          </h2>
          <Link href="/products" className="inline-block bg-primary text-white px-10 py-4 rounded-full font-medium hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-xl">
            Explore Collection
          </Link>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
      </section>
    </div>
  );
}
