import { useState } from "react";
import { Link } from "wouter";
import { useListProducts, useListCategories, Product, Category } from "@workspace/api-client-react";
import { products as staticProducts } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, SlidersHorizontal, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDebounce } from "@/hooks/use-debounce";

export default function Products() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);
  const [category, setCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("newest");
  const [page, setPage] = useState(1);
  const limit = 16;

  // Real API hooks (with fallback to static data if API fails/empty)
  const { data: categoriesData } = useListCategories();
  
  const params = {
    category: category !== "all" ? category : undefined,
    search: debouncedSearch || undefined,
    sortBy: sortBy as any,
    page,
    limit
  };
  
  const { data: productsData, isLoading } = useListProducts(params);
  const productsFromObject =
    typeof productsData === "object" &&
    productsData !== null &&
    "products" in productsData &&
    Array.isArray((productsData as { products?: unknown }).products)
      ? ((productsData as { products: Product[] }).products ?? [])
      : [];
  const normalizedProducts: Product[] = Array.isArray(productsData)
    ? productsData
    : productsFromObject;
  const normalizedTotalPages =
    typeof (productsData as { totalPages?: unknown } | null | undefined)?.totalPages === "number"
      ? ((productsData as { totalPages: number }).totalPages ?? 1)
      : 1;

  // Fallback to static data
  let displayProducts = normalizedProducts;
  let totalPages = normalizedTotalPages;

  if (displayProducts.length === 0 && !isLoading) {
    let filtered = [...staticProducts];
    if (category !== "all") filtered = filtered.filter(p => p.category === category);
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description?.toLowerCase().includes(q)
      );
    }
    
    if (sortBy === "price_asc") filtered.sort((a, b) => a.price - b.price);
    else if (sortBy === "price_desc") filtered.sort((a, b) => b.price - a.price);
    else if (sortBy === "name_asc") filtered.sort((a, b) => a.name.localeCompare(b.name));
    
    totalPages = Math.ceil(filtered.length / limit);
    displayProducts = filtered.slice((page - 1) * limit, page * limit);
  }

  const categoriesFromObject =
    typeof categoriesData === "object" &&
    categoriesData !== null &&
    "categories" in categoriesData &&
    Array.isArray((categoriesData as { categories?: unknown }).categories)
      ? ((categoriesData as { categories: Category[] }).categories ?? [])
      : [];
  const normalizedCategories: Category[] = Array.isArray(categoriesData)
    ? categoriesData
    : categoriesFromObject;
  const categories = normalizedCategories.length > 0 ? normalizedCategories : [
    { name: "Ladoo", count: 50 },
    { name: "Barfi", count: 50 },
    { name: "Kaju", count: 50 },
    { name: "Namkeen", count: 50 },
    { name: "Gift Box", count: 50 }
  ];

  return (
    <div className="min-h-screen bg-background pt-20 pb-24">
      {/* Header */}
      <div className="bg-primary/5 py-12 border-b border-border/50 mb-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Our Sweet Collection</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our wide range of traditional Indian sweets and savories, all crafted with love and the finest ingredients since 1983.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0 space-y-8">
          <div className="bg-card/40 backdrop-blur-md p-6 rounded-2xl border border-border/50 shadow-sm sticky top-28">
            <h2 className="font-serif font-bold text-xl mb-4 flex items-center text-foreground">
              <SlidersHorizontal className="w-5 h-5 mr-2 text-primary" /> Filters
            </h2>
            
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search sweets..." 
                  className="pl-9 bg-background/50"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-3">Categories</h3>
              <div className="space-y-2">
                <button 
                  onClick={() => { setCategory("all"); setPage(1); }}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm ${category === "all" ? "bg-primary text-primary-foreground font-medium" : "hover:bg-muted text-foreground"}`}
                >
                  All Sweets
                </button>
                {categories.map(c => (
                  <button 
                    key={c.name}
                    onClick={() => { setCategory(c.name); setPage(1); }}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm flex justify-between items-center ${category === c.name ? "bg-primary text-primary-foreground font-medium" : "hover:bg-muted text-foreground"}`}
                  >
                    <span>{c.name}</span>
                    {c.count !== undefined && <span className="text-xs opacity-70">({c.count})</span>}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-3">Sort By</h3>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full bg-background/50">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest Arrivals</SelectItem>
                  <SelectItem value="price_asc">Price: Low to High</SelectItem>
                  <SelectItem value="price_desc">Price: High to Low</SelectItem>
                  <SelectItem value="name_asc">Name: A to Z</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : displayProducts.length === 0 ? (
            <div className="text-center py-20 bg-card/30 backdrop-blur-sm rounded-2xl border border-border/50">
              <div className="w-20 h-20 mx-auto bg-muted rounded-full flex items-center justify-center mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-foreground mb-2">No sweets found</h3>
              <p className="text-muted-foreground mb-6">Try adjusting your filters or search query.</p>
              <Button onClick={() => { setSearch(""); setCategory("all"); }}>
                Clear Filters
              </Button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <AnimatePresence mode="popLayout">
                  {displayProducts.map((product, i) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ProductCard product={product} index={i % 8} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {totalPages > 1 && (
                <div className="mt-12 flex justify-center gap-2">
                  <Button 
                    variant="outline" 
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                  >
                    Previous
                  </Button>
                  <div className="flex items-center px-4 font-medium">
                    Page {page} of {totalPages}
                  </div>
                  <Button 
                    variant="outline" 
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
