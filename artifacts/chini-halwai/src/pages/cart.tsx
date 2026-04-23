import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useCart } from "@/hooks/use-cart";
import { useCreateOrder } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerPhone: z.string().min(10, "Please enter a valid phone number"),
  customerEmail: z.string().email("Please enter a valid email").optional().or(z.literal('')),
  deliveryAddress: z.string().min(10, "Please enter your full delivery address"),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

export default function Cart() {
  const { items, updateQuantity, removeItem, totalPrice, clearCart } = useCart();
  const [_, setLocation] = useLocation();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const imageFallbackUrl =
    "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Crect width='240' height='240' fill='%23fff7ed'/%3E%3Ctext x='50%25' y='54%25' text-anchor='middle' font-size='34'%3E%F0%9F%8D%AC%3C/text%3E%3C/svg%3E";

  const createOrder = useCreateOrder();

  const form = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: "",
      customerPhone: "",
      customerEmail: "",
      deliveryAddress: "",
    },
  });

  const onSubmit = async (data: CheckoutValues) => {
    if (items.length === 0) return;

    try {
      await createOrder.mutateAsync({
        data: {
          ...data,
          items: items.map(i => ({ productId: i.productId, quantity: i.quantity, price: i.price })),
          totalAmount: totalPrice,
        }
      });
      
      setOrderSuccess(true);
      clearCart();
      toast.success("Order placed successfully!");
      window.scrollTo(0, 0);
    } catch (error) {
      toast.error("Failed to place order. Please try again.");
    }
  };

  if (orderSuccess) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-background py-24 px-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full bg-card p-8 rounded-3xl shadow-xl border border-border/50 text-center"
        >
          <div className="w-20 h-20 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-foreground mb-4">Order Confirmed!</h2>
          <p className="text-muted-foreground mb-8">
            Thank you for your order. We've received your request and will start preparing your fresh sweets right away.
          </p>
          <Button asChild className="w-full">
            <Link href="/products">Continue Shopping</Link>
          </Button>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-background py-24 px-4">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6 text-muted-foreground">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-serif font-bold text-foreground mb-4">Your cart is empty</h2>
        <p className="text-muted-foreground mb-8 text-center max-w-md">
          Looks like you haven't added any of our delicious sweets to your cart yet.
        </p>
        <Button asChild size="lg">
          <Link href="/products">Browse Sweets</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-12 pb-24">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-serif font-bold text-foreground mb-12">Your Cart</h1>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="w-full lg:w-3/5 xl:w-2/3">
            <div className="space-y-6">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.productId}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    className="flex flex-col sm:flex-row items-center gap-6 bg-card/40 backdrop-blur-sm p-4 rounded-2xl border border-border/50 shadow-sm"
                  >
                    <div className="w-full sm:w-32 aspect-square rounded-xl overflow-hidden flex-shrink-0 bg-muted">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = imageFallbackUrl;
                        }}
                      />
                    </div>
                    
                    <div className="flex-1 text-center sm:text-left w-full">
                      <Link href={`/products/${item.productId}`}>
                        <h3 className="font-serif font-bold text-xl hover:text-primary transition-colors">{item.name}</h3>
                      </Link>
                      <div className="text-muted-foreground font-medium mt-1">₹{item.price}</div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="flex items-center bg-background border border-border rounded-lg shadow-sm">
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="w-10 h-10 flex items-center justify-center text-foreground hover:bg-muted/50 rounded-l-lg transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <div className="w-10 text-center font-medium border-x border-border">
                          {item.quantity}
                        </div>
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="w-10 h-10 flex items-center justify-center text-foreground hover:bg-muted/50 rounded-r-lg transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="font-bold text-lg w-20 text-right">
                        ₹{item.price * item.quantity}
                      </div>

                      <button 
                        onClick={() => removeItem(item.productId)}
                        className="text-muted-foreground hover:text-destructive transition-colors p-2"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Order Summary & Checkout */}
          <div className="w-full lg:w-2/5 xl:w-1/3">
            <div className="bg-card/60 backdrop-blur-md p-8 rounded-3xl border border-border/50 shadow-lg sticky top-28">
              <h2 className="text-2xl font-serif font-bold mb-6 border-b border-border/50 pb-4">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₹{totalPrice}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-foreground border-t border-border/50 pt-4 mt-4">
                  <span>Total</span>
                  <span>₹{totalPrice}</span>
                </div>
              </div>

              {!isCheckingOut ? (
                <Button 
                  size="lg" 
                  className="w-full h-14 text-lg rounded-xl shadow-lg shadow-primary/20"
                  onClick={() => setIsCheckingOut(true)}
                >
                  Proceed to Checkout <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="pt-6 border-t border-border/50"
                >
                  <h3 className="font-bold text-lg mb-4">Delivery Details</h3>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="customerName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="customerPhone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="+91 9876543210" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="customerEmail"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email (Optional)</FormLabel>
                            <FormControl>
                              <Input placeholder="john@example.com" type="email" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="deliveryAddress"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Complete Delivery Address</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="House/Flat No., Street, Area, Landmark" 
                                className="resize-none"
                                rows={3}
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="flex gap-4 pt-4">
                        <Button 
                          type="button" 
                          variant="outline" 
                          className="flex-1"
                          onClick={() => setIsCheckingOut(false)}
                        >
                          Cancel
                        </Button>
                        <Button 
                          type="submit" 
                          className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                          disabled={createOrder.isPending}
                        >
                          {createOrder.isPending ? "Processing..." : "Place Order"}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
