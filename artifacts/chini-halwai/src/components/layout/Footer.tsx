import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12 mt-auto">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-serif text-2xl font-bold mb-4 text-primary">Chini Halwai</h3>
          <p className="text-sm opacity-90 leading-relaxed mb-4">
            A legendary sweet shop in Morena, bringing you the authentic taste of tradition since 1983. Founded by Kishanlal Mangal Ji, now managed by Amit Mangal.
          </p>
          <p className="text-sm font-medium opacity-80">
            Station Road, Morena M.P.<br/>
            +91 94251-21297 | +91 6266432105
          </p>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-4 text-primary">Quick Links</h4>
          <ul className="space-y-2 text-sm opacity-90">
            <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><Link href="/products" className="hover:text-primary transition-colors">Shop Sweets</Link></li>
            <li><Link href="/about" className="hover:text-primary transition-colors">Our Story</Link></li>
            <li><Link href="/cart" className="hover:text-primary transition-colors">Cart</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-4 text-primary">Categories</h4>
          <ul className="space-y-2 text-sm opacity-90">
            <li><Link href="/products?category=Ladoo" className="hover:text-primary transition-colors">Premium Ladoo</Link></li>
            <li><Link href="/products?category=Barfi" className="hover:text-primary transition-colors">Special Barfi</Link></li>
            <li><Link href="/products?category=Kaju" className="hover:text-primary transition-colors">Kaju Sweets</Link></li>
            <li><Link href="/products?category=Namkeen" className="hover:text-primary transition-colors">Crispy Namkeen</Link></li>
            <li><Link href="/products?category=Gift+Box" className="hover:text-primary transition-colors">Gift Boxes</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-6 border-t border-secondary-foreground/20 text-center text-xs opacity-70">
        &copy; {new Date().getFullYear()} Chini Halwai. All rights reserved.
      </div>
    </footer>
  );
}
