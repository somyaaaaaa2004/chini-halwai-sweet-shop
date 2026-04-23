import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { Product } from "@workspace/api-client-react";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import ladooImage from "@assets/58f5a7da-2b2c-47bc-bc0f-21209af84abd_1775667834759.png";
import barfiImage from "@assets/Kaju-Elaichi-Barfi-1-Phablet_1775668636179.jpg";
import kajuImage from "@assets/61uYpZD-0kL_1775668505574.jpg";
import namkeenImage from "@assets/og-1532719689_1775668587134.jpg";
import giftBoxImage from "@assets/81wgTNxgecL_1775668496274.jpg";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const INLINE_PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff7ed"/>
          <stop offset="100%" stop-color="#fde68a"/>
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill="url(#g)"/>
      <circle cx="200" cy="185" r="56" fill="#f59e0b" opacity="0.25"/>
      <text x="200" y="200" text-anchor="middle" font-size="56">🍬</text>
      <text x="200" y="255" text-anchor="middle" font-size="20" fill="#7c2d12" font-family="Arial, sans-serif">Sweet image</text>
    </svg>`,
  );

function getCategoryFallback(category: string): string {
  const normalized = category.toLowerCase();
  if (normalized.includes("barfi")) return barfiImage;
  if (normalized.includes("kaju")) return kajuImage;
  if (normalized.includes("namkeen")) return namkeenImage;
  if (normalized.includes("gift")) return giftBoxImage;
  return ladooImage;
}

function ProductImage({
  src,
  alt,
  name,
  category,
}: {
  src: string;
  alt: string;
  name: string;
  category: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const candidates = useMemo(() => {
    const list = [
      typeof src === "string" ? src.trim() : "",
      getCategoryFallback(category),
      INLINE_PLACEHOLDER,
    ].filter((item) => item.length > 0);
    return Array.from(new Set(list));
  }, [src, category]);
  const [candidateIndex, setCandidateIndex] = useState(0);
  const currentSrc = candidates[candidateIndex] ?? INLINE_PLACEHOLDER;
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
    setCandidateIndex(0);
  }, [src, name, category]);

  useEffect(() => {
    if (loaded) return;
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, [loaded, currentSrc]);

  const handleError = () => {
    if (candidateIndex < candidates.length - 1) {
      setLoaded(false);
      setCandidateIndex((prev) => prev + 1);
      return;
    }
    setFailed(true);
    setLoaded(true);
  };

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
        key={currentSrc}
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
      {failed && (
        <div className="absolute bottom-2 left-2 rounded bg-background/80 px-2 py-1 text-xs text-muted-foreground">
          placeholder image
        </div>
      )}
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
              category={product.category}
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
