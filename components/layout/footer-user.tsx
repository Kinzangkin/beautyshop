import Link from "next/link";

export function FooterUser() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          <div className="md:col-span-2">
            <h3 className="text-lg font-serif mb-4">Newsletter</h3>
            <p className="text-sm text-primary-foreground/70 mb-4 max-w-sm">
              Subscribe to our newsletter for exclusive offers, skincare tips, and early access to new collections.
            </p>
            <div className="flex gap-2 max-w-sm">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent border-b border-primary-foreground/30 px-0 py-2 focus:outline-none focus:border-gold w-full text-sm transition-colors"
              />
              <button className="text-sm font-medium tracking-wide hover:text-gold transition-colors uppercase whitespace-nowrap px-2">
                Subscribe
              </button>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-serif mb-4">Shop</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/products" className="text-sm text-primary-foreground/70 hover:text-gold transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/products?category=skincare" className="text-sm text-primary-foreground/70 hover:text-gold transition-colors">
                  Skincare
                </Link>
              </li>
              <li>
                <Link href="/products?category=bodycare" className="text-sm text-primary-foreground/70 hover:text-gold transition-colors">
                  Bodycare
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-serif mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-sm text-primary-foreground/70 hover:text-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-primary-foreground/70 hover:text-gold transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-sm text-primary-foreground/70 hover:text-gold transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-16 flex justify-center overflow-hidden">
          <h2 className="text-[12vw] leading-none font-serif tracking-tighter text-center">
            LUXE BEAUTÉ
          </h2>
        </div>
        
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-primary-foreground/50 border-t border-primary-foreground/10 pt-6">
          <p>&copy; {new Date().getFullYear()} LUXE BEAUTÉ. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="/terms" className="hover:text-primary-foreground transition-colors">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-primary-foreground transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
