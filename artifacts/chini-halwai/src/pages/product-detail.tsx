import { useState, useEffect } from "react";
import { useParams, Link } from "wouter";
import { useGetProduct } from "@workspace/api-client-react";
import { products as staticProducts } from "@/data/products";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Minus, Plus, ShoppingBag, Truck, ShieldCheck, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProductDetail() {
  const params = useParams<{ id: string }>();
  const productId = parseInt(params.id || "0", 10);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  const { data: apiProduct, isLoading } = useGetProduct(productId);

  const product = apiProduct || staticProducts.find((p) => p.id === productId);
  const imageFallbackUrl =
    "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E%3Crect width='600' height='600' fill='%23fff7ed'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' font-size='54'%3E%F0%9F%8D%AC%3C/text%3E%3C/svg%3E";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [productId]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-24 min-h-screen">
        <div className="flex flex-col md:flex-row gap-12">
          <div className="w-full md:w-1/2">
            <Skeleton className="w-full aspect-square rounded-3xl" />
          </div>
          <div className="w-full md:w-1/2 space-y-6">
            <Skeleton className="w-24 h-6" />
            <Skeleton className="w-3/4 h-12" />
            <Skeleton className="w-full h-24" />
            <Skeleton className="w-32 h-8" />
            <Skeleton className="w-full h-14" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-32 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-3xl font-serif font-bold text-foreground mb-4">Sweet Not Found</h2>
        <p className="text-muted-foreground mb-8">We couldn't find the sweet you're looking for.</p>
        <Button asChild>
          <Link href="/products">Browse All Sweets</Link>
        </Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      quantity,
    });
    toast.success(`Added ${quantity} ${product.name} to cart`);
  };

  return (
    <div className="min-h-screen bg-background pt-8 pb-24">
      <div className="container mx-auto px-4">
        <Link href="/products" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Sweets
        </Link>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Image Gallery */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl border border-border/50 bg-muted/20 group">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                onError={(e) => {
                  e.currentTarget.src = imageFallbackUrl;
                }}
              />
              {product.featured && (
                <div className="absolute top-6 left-6 bg-accent text-accent-foreground px-4 py-1.5 rounded-full text-sm font-bold shadow-lg">
                  Bestseller
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-4 gap-4 mt-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden border border-border/50 bg-muted/20 opacity-70 hover:opacity-100 cursor-pointer transition-opacity">
                  <img 
                    src={product.imageUrl} 
                    alt={`${product.name} view ${i}`} 
                    className="w-full h-full object-cover" 
                    onError={(e) => {
                      e.currentTarget.src = imageFallbackUrl;
                    }}
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-1/2 flex flex-col"
          >
            <div className="mb-2 text-sm font-bold tracking-widest text-primary uppercase">
              {product.category}
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              {product.name}
            </h1>
            
            <div className="text-3xl font-bold text-foreground mb-6">
              ₹{product.price} <span className="text-lg text-muted-foreground font-normal line-through ml-2">₹{Math.floor(product.price * 1.2)}</span>
            </div>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {product.description}
            </p>

            <div className="bg-card/40 backdrop-blur-md border border-border/50 rounded-2xl p-6 mb-8">
              <div className="flex flex-col sm:flex-row gap-6 sm:items-end">
                <div>
                  <div className="text-sm font-bold text-muted-foreground mb-3 uppercase tracking-wider">Weight</div>
                  <div className="inline-flex items-center justify-center bg-background border border-border px-6 py-3 rounded-xl font-medium shadow-sm">
                    {product.weight || "500g"}
                  </div>
                </div>

                <div>
                  <div className="text-sm font-bold text-muted-foreground mb-3 uppercase tracking-wider">Quantity</div>
                  <div className="inline-flex items-center bg-background border border-border rounded-xl shadow-sm h-[50px]">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-12 h-full flex items-center justify-center text-foreground hover:bg-muted/50 rounded-l-xl transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <div className="w-12 h-full flex items-center justify-center font-medium border-x border-border">
                      {quantity}
                    </div>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-12 h-full flex items-center justify-center text-foreground hover:bg-muted/50 rounded-r-xl transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <Button 
                size="lg" 
                className="w-full mt-6 h-14 text-lg rounded-xl shadow-lg shadow-primary/20"
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                {product.inStock ? (
                  <>
                    <ShoppingBag className="w-5 h-5 mr-2" /> Add to Cart — ₹{product.price * quantity}
                  </>
                ) : (
                  "Out of Stock"
                )}
              </Button>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-auto">
              <div className="flex items-center gap-3 p-4 bg-muted/20 rounded-xl border border-border/30">
                <div className="text-primary bg-primary/10 p-2 rounded-full">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-sm font-medium">100% Pure Ghee</div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-muted/20 rounded-xl border border-border/30">
                <div className="text-primary bg-primary/10 p-2 rounded-full">
                  <Heart className="w-5 h-5" />
                </div>
                <div className="text-sm font-medium">Handmade with Love</div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-muted/20 rounded-xl border border-border/30">
                <div className="text-primary bg-primary/10 p-2 rounded-full">
                  <Truck className="w-5 h-5" />
                </div>
                <div className="text-sm font-medium">Fresh Delivery</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
