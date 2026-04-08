import { Link } from "wouter";
import { useCart } from "@/hooks/use-cart";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import logoUrl from "@assets/Screenshot_2026-04-08_214131_1775664966001.png";
import { Badge } from "@/components/ui/badge";

export function Navbar() {
  const { totalItems } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop Sweets", href: "/products" },
    { name: "Our Story", href: "/about" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-lg border-b border-border/40 shadow-sm">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <img src={logoUrl} alt="Chini Halwai Logo" className="h-14 w-auto object-contain" />
          <div className="hidden md:flex flex-col">
            <span className="font-serif font-bold text-xl text-primary-foreground leading-tight">Chini Halwai</span>
            <span className="text-xs text-muted-foreground uppercase tracking-widest">Since 1983</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium hover:text-primary transition-colors">
              {link.name}
            </Link>
          ))}
          <Link href="/cart" className="relative p-2 hover:bg-primary/10 rounded-full transition-colors text-primary-foreground">
            <ShoppingBag className="w-6 h-6" />
            {totalItems > 0 && (
              <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-secondary text-white rounded-full text-xs">
                {totalItems}
              </Badge>
            )}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-4">
          <Link href="/cart" className="relative p-2 text-primary-foreground">
            <ShoppingBag className="w-6 h-6" />
            {totalItems > 0 && (
              <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-secondary text-white rounded-full text-xs">
                {totalItems}
              </Badge>
            )}
          </Link>
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-primary-foreground">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-background border-b border-border shadow-lg py-4 px-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              className="text-lg font-medium py-2 border-b border-border/40 hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
