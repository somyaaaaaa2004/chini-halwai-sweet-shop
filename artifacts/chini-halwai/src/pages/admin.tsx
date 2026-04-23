import { useState } from "react";
import { 
  useListProducts, 
  useListOrders, 
  useGetProductStats,
  useCreateProduct,
  useUpdateProduct,
  useDeleteProduct
} from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LayoutDashboard, Package, ShoppingCart, Loader2, Plus, Edit, Trash2 } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

const productSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  price: z.coerce.number().min(1),
  category: z.string().min(2),
  imageUrl: z.string().url(),
  weight: z.string().optional(),
  inStock: z.boolean().default(true),
  featured: z.boolean().default(false),
});

type ProductFormValues = z.infer<typeof productSchema>;

export default function Admin() {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<number | null>(null);

  // Queries
  const { data: statsData, isLoading: isLoadingStats } = useGetProductStats();
  const { data: productsData, isLoading: isLoadingProducts } = useListProducts({ limit: 100 });
  const { data: ordersData, isLoading: isLoadingOrders } = useListOrders();
  const productsFromObject =
    typeof productsData === "object" &&
    productsData !== null &&
    "products" in productsData &&
    Array.isArray((productsData as { products?: unknown }).products)
      ? ((productsData as { products: any[] }).products ?? [])
      : [];
  const ordersFromObject =
    typeof ordersData === "object" &&
    ordersData !== null &&
    "orders" in ordersData &&
    Array.isArray((ordersData as { orders?: unknown }).orders)
      ? ((ordersData as { orders: any[] }).orders ?? [])
      : [];
  const products = Array.isArray(productsData) ? productsData : productsFromObject;
  const orders = Array.isArray(ordersData) ? ordersData : ordersFromObject;
  const productImageFallbackUrl =
    "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Crect width='120' height='120' fill='%23fef3c7'/%3E%3Ctext x='50%25' y='55%25' text-anchor='middle' font-size='24'%3E%F0%9F%8D%AC%3C/text%3E%3C/svg%3E";

  // Mutations
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      description: "",
      price: 0,
      category: "Ladoo",
      imageUrl: "",
      weight: "500g",
      inStock: true,
      featured: false,
    },
  });

  const handleEdit = (product: any) => {
    setEditingProductId(product.id);
    form.reset({
      name: product.name,
      description: product.description || "",
      price: product.price,
      category: product.category,
      imageUrl: product.imageUrl,
      weight: product.weight || "500g",
      inStock: product.inStock,
      featured: product.featured || false,
    });
    setIsProductModalOpen(true);
  };

  const handleCreateNew = () => {
    setEditingProductId(null);
    form.reset({
      name: "",
      description: "",
      price: 0,
      category: "Ladoo",
      imageUrl: "",
      weight: "500g",
      inStock: true,
      featured: false,
    });
    setIsProductModalOpen(true);
  };

  const onSubmitProduct = async (data: ProductFormValues) => {
    try {
      if (editingProductId) {
        await updateProduct.mutateAsync({ id: editingProductId, data });
        toast.success("Product updated successfully");
      } else {
        await createProduct.mutateAsync({ data });
        toast.success("Product created successfully");
      }
      setIsProductModalOpen(false);
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products/stats"] });
    } catch (error) {
      toast.error("Failed to save product");
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteProduct.mutateAsync({ id });
        toast.success("Product deleted");
        queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      } catch (error) {
        toast.error("Failed to delete product");
      }
    }
  };

  return (
    <div className="min-h-screen bg-muted/20 pb-24">
      <div className="bg-primary text-primary-foreground py-8 mb-8 shadow-md">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-serif font-bold">Chini Halwai Admin</h1>
          <p className="opacity-80 mt-2">Manage your sweets, orders, and store analytics.</p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="bg-background border border-border/50 shadow-sm p-1">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <LayoutDashboard className="w-4 h-4 mr-2" /> Dashboard
            </TabsTrigger>
            <TabsTrigger value="products" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Package className="w-4 h-4 mr-2" /> Products
            </TabsTrigger>
            <TabsTrigger value="orders" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <ShoppingCart className="w-4 h-4 mr-2" /> Orders
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            {isLoadingStats ? (
              <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-card p-6 rounded-2xl border border-border/50 shadow-sm">
                  <div className="text-muted-foreground mb-2 text-sm font-bold uppercase tracking-wider">Total Products</div>
                  <div className="text-4xl font-serif font-bold text-foreground">{statsData?.totalProducts || 0}</div>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-border/50 shadow-sm">
                  <div className="text-muted-foreground mb-2 text-sm font-bold uppercase tracking-wider">Categories</div>
                  <div className="text-4xl font-serif font-bold text-foreground">{statsData?.totalCategories || 0}</div>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-border/50 shadow-sm">
                  <div className="text-muted-foreground mb-2 text-sm font-bold uppercase tracking-wider">Total Orders</div>
                  <div className="text-4xl font-serif font-bold text-foreground">{statsData?.totalOrders || 0}</div>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-border/50 shadow-sm">
                  <div className="text-muted-foreground mb-2 text-sm font-bold uppercase tracking-wider">Total Revenue</div>
                  <div className="text-4xl font-serif font-bold text-primary">₹{statsData?.totalRevenue || 0}</div>
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="products" className="space-y-6">
            <div className="flex justify-between items-center bg-card p-4 rounded-2xl border border-border/50 shadow-sm">
              <h2 className="text-xl font-bold font-serif">Product Catalog</h2>
              <Dialog open={isProductModalOpen} onOpenChange={setIsProductModalOpen}>
                <DialogTrigger asChild>
                  <Button onClick={handleCreateNew} className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                    <Plus className="w-4 h-4 mr-2" /> Add Sweet
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{editingProductId ? "Edit Sweet" : "Add New Sweet"}</DialogTitle>
                  </DialogHeader>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmitProduct)} className="space-y-4 pt-4">
                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Product Name</FormLabel>
                              <FormControl><Input {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="price"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Price (₹)</FormLabel>
                              <FormControl><Input type="number" {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="category"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Category</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select category" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="Ladoo">Ladoo</SelectItem>
                                  <SelectItem value="Barfi">Barfi</SelectItem>
                                  <SelectItem value="Kaju">Kaju</SelectItem>
                                  <SelectItem value="Namkeen">Namkeen</SelectItem>
                                  <SelectItem value="Gift Box">Gift Box</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="weight"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Weight</FormLabel>
                              <FormControl><Input placeholder="e.g. 500g" {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <FormField
                        control={form.control}
                        name="imageUrl"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Image URL</FormLabel>
                            <FormControl><Input placeholder="https://..." {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Description</FormLabel>
                            <FormControl><Textarea rows={3} {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="flex gap-6 py-2">
                        <FormField
                          control={form.control}
                          name="inStock"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                              <FormControl>
                                <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                              </FormControl>
                              <div className="space-y-1 leading-none">
                                <FormLabel>In Stock</FormLabel>
                              </div>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="featured"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                              <FormControl>
                                <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                              </FormControl>
                              <div className="space-y-1 leading-none">
                                <FormLabel>Featured</FormLabel>
                              </div>
                            </FormItem>
                          )}
                        />
                      </div>

                      <Button type="submit" className="w-full" disabled={createProduct.isPending || updateProduct.isPending}>
                        {createProduct.isPending || updateProduct.isPending ? "Saving..." : "Save Product"}
                      </Button>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="bg-card rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              {isLoadingProducts ? (
                <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Image</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell>
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-12 h-12 rounded-lg object-cover bg-muted"
                            onError={(e) => {
                              e.currentTarget.src = productImageFallbackUrl;
                            }}
                          />
                        </TableCell>
                        <TableCell className="font-medium">
                          {product.name}
                          {product.featured && <Badge variant="secondary" className="ml-2 text-[10px]">Featured</Badge>}
                        </TableCell>
                        <TableCell>{product.category}</TableCell>
                        <TableCell>₹{product.price}</TableCell>
                        <TableCell>
                          <Badge variant={product.inStock ? "default" : "destructive"}>
                            {product.inStock ? "In Stock" : "Out of Stock"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" onClick={() => handleEdit(product)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDelete(product.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                    {products.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                          No products found. Start by adding some sweets!
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              )}
            </div>
          </TabsContent>

          <TabsContent value="orders">
            <div className="bg-card rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              {isLoadingOrders ? (
                <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Items</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">#{order.id}</TableCell>
                        <TableCell>{order.customerName}</TableCell>
                        <TableCell>{order.customerPhone}</TableCell>
                        <TableCell>{order.items.reduce((sum: number, item: { quantity: number }) => sum + item.quantity, 0)} items</TableCell>
                        <TableCell className="font-bold">₹{order.totalAmount}</TableCell>
                        <TableCell>
                          <Badge className="bg-primary/20 text-primary hover:bg-primary/30 border-none">
                            {order.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{new Date(order.createdAt).toLocaleDateString()}</TableCell>
                      </TableRow>
                    ))}
                    {orders.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">
                          No orders received yet.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
