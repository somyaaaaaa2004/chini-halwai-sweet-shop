import { useState } from "react";
import { Link } from "wouter";
import { Product } from "@workspace/api-client-react";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
  index?: number;
}

function buildFallbackUrl(name: string): string {
  const encoded = encodeURIComponent(
    `${name} indian sweet premium glossy handmade traditional festive`
  );
  return `https://image.pollinations.ai/prompt/${encoded}?width=400&height=400&nologo=true`;
}

function ProductImage({ src, alt, name }: { src: string; alt: string; name: string }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [triedFallback, setTriedFallback] = useState(false);

  const handleError = () => {
    if (!triedFallback) {
      setTriedFallback(true);
      setError(true);
    }
  };

  const currentSrc = error && !triedFallback ? src : error ? buildFallbackUrl(name) : src;

  return (
    <div className="relative w-full h-full bg-muted/40">
      {/* Skeleton shown while loading */}
      <AnimatePresence>
        {!loaded && (
          <motion.div
            key="skeleton"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-gradient-to-br from-rose-100 via-amber-50 to-yellow-100 animate-pulse"
          >
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-3xl">🍬</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actual image */}
      <motion.img
        key={error ? "fallback" : "original"}
        src={currentSrc}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        onLoad={() => setLoaded(true)}
        onError={handleError}
      />
    </div>
  );
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      quantity: 1,
    });
    toast.success(`Added ${product.name} to cart`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.4) }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      data-testid={`card-product-${product.id}`}
    >
      <Link href={`/products/${product.id}`}>
        <div className="group h-full flex flex-col bg-card/60 backdrop-blur-sm border border-card-border/50 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
          <div className="relative aspect-square overflow-hidden">
            <ProductImage
              src={product.imageUrl}
              alt={product.name}
              name={product.name}
            />

            {product.featured && (
              <div className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs font-bold px-2 py-1 rounded-full shadow-sm z-10">
                Bestseller
              </div>
            )}
            <div className="absolute top-3 right-3 bg-background/80 backdrop-blur-md text-foreground text-xs font-medium px-2 py-1 rounded-full border border-border/50 shadow-sm z-10">
              {product.weight}
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 z-10">
              <Button
                onClick={handleAddToCart}
                className="bg-primary/90 hover:bg-primary text-primary-foreground backdrop-blur-md border-none shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 rounded-full px-6"
                size="sm"
                data-testid={`button-add-to-cart-${product.id}`}
              >
                <Plus className="w-4 h-4 mr-1" /> Add to Cart
              </Button>
            </div>
          </div>

          <div className="p-5 flex flex-col flex-grow">
            <div className="text-xs text-muted-foreground mb-1 font-medium tracking-wider uppercase">
              {product.category}
            </div>
            <h3 className="font-serif font-bold text-lg text-foreground mb-2 line-clamp-1 group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-grow">
              {product.description}
            </p>
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/40">
              <span className="font-bold text-lg text-foreground">
                ₹{product.price}
              </span>
              <button
                onClick={handleAddToCart}
                className="w-10 h-10 rounded-full bg-secondary/10 text-secondary flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-colors md:hidden"
                data-testid={`button-cart-mobile-${product.id}`}
              >
                <ShoppingBag className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
