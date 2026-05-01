'use client';

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, User, Menu, X, LogOut, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";
import { Session } from "next-auth";
import { logoutUser } from "@/app/actions/auth";

export function NavbarUser({ session }: { session: Session | null }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50 transition-all duration-300">
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        {/* Mobile Menu Button (Left) */}
        <button 
          className="md:hidden p-2 -ml-2 text-primary hover:text-gold transition-colors"
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Left Navigation (Desktop) */}
        <nav className="hidden md:flex items-center gap-8 flex-1">
          <Link href="/" className="text-sm font-medium tracking-wide hover:text-gold transition-colors">
            HOME
          </Link>
          <Link href="/products" className="text-sm font-medium tracking-wide hover:text-gold transition-colors">
            SHOP
          </Link>
          <Link href="/about" className="text-sm font-medium tracking-wide hover:text-gold transition-colors">
            ABOUT
          </Link>
        </nav>

        {/* Center Logo */}
        <Link href="/" className="text-center">
          <h1 className="text-2xl md:text-3xl font-serif tracking-widest text-primary">LUXE BEAUTÉ</h1>
        </Link>

        {/* Right Icons */}
        <div className="flex items-center justify-end gap-4 md:gap-5 flex-1">
          {session ? (
            <div className="hidden sm:flex items-center gap-4">
              <Link href="/dashboard" className="text-sm font-medium hover:text-gold transition-colors">
                {session.user?.name?.split(' ')[0]}
              </Link>
              {session.user.role === 'ADMIN' && (
                <Link href="/admin" className="p-2 hover:text-gold transition-colors" title="Admin Dashboard">
                  <LayoutDashboard className="w-5 h-5" strokeWidth={1.5} />
                </Link>
              )}
              <button 
                onClick={() => logoutUser()}
                className="p-2 hover:text-red-500 transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>
          ) : (
            <Link href="/login" className="hover:text-gold transition-colors hidden sm:block">
              <User className="w-5 h-5" strokeWidth={1.5} />
              <span className="sr-only">Account</span>
            </Link>
          )}

          <Link href="/cart" className="hover:text-gold transition-colors relative">
            <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
            <span className="absolute -top-1.5 -right-2 bg-gold text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
              0
            </span>
            <span className="sr-only">Cart</span>
          </Link>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={cn(
          "fixed inset-0 top-20 bg-background/95 backdrop-blur-xl z-40 transition-all duration-300 flex flex-col items-center justify-start pt-10 gap-8 md:hidden overflow-hidden",
          isMobileMenuOpen ? "opacity-100 visible h-[calc(100vh-5rem)]" : "opacity-0 invisible h-0"
        )}
      >
        <Link 
          href="/" 
          onClick={toggleMenu}
          className="text-xl font-serif tracking-widest hover:text-gold transition-colors"
        >
          HOME
        </Link>
        <Link 
          href="/products" 
          onClick={toggleMenu}
          className="text-xl font-serif tracking-widest hover:text-gold transition-colors"
        >
          SHOP
        </Link>
        <Link 
          href="/about" 
          onClick={toggleMenu}
          className="text-xl font-serif tracking-widest hover:text-gold transition-colors"
        >
          ABOUT
        </Link>
        
        <div className="w-16 h-px bg-border my-4" />
        
        {session ? (
          <>
            <div className="text-center">
              <p className="text-sm text-primary/60 mb-2">Hello, {session.user?.name}</p>
              <div className="flex flex-col gap-4">
                <Link href="/dashboard" onClick={toggleMenu} className="text-lg font-medium hover:text-gold">My Account</Link>
                {session.user.role === 'ADMIN' && (
                  <Link href="/admin" onClick={toggleMenu} className="text-lg font-medium hover:text-gold">Admin Panel</Link>
                )}
                <button onClick={() => { logoutUser(); toggleMenu(); }} className="text-lg font-medium text-red-500">Logout</button>
              </div>
            </div>
          </>
        ) : (
          <Link 
            href="/login" 
            onClick={toggleMenu}
            className="text-lg font-medium hover:text-gold transition-colors flex items-center gap-2"
          >
            <User className="w-5 h-5" /> Account / Login
          </Link>
        )}
      </div>
    </header>
  );
}
