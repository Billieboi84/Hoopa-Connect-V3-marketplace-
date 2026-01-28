import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, Loader2, PackageOpen } from "lucide-react";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

const CATEGORIES = ["All", "Cars", "Tools", "Furniture", "Artwork", "Electronics", "Other"];

export default function Marketplace() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  
  const { data: products, isLoading } = useProducts({ 
    category: activeCategory === "All" ? undefined : activeCategory,
    search: searchQuery || undefined
  });

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b border-white/5 pt-12 pb-8">
        <div className="container px-4">
          <h1 className="text-4xl font-display font-bold text-white mb-6">Marketplace</h1>
          
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search items..." 
                className="pl-10 bg-background/50 border-white/10 focus:border-primary h-11 rounded-xl"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            {/* Filter Toggle (Mobile) - Could implement expanded filters later */}
            <Button variant="outline" className="md:hidden w-full border-white/10">
              <Filter className="w-4 h-4 mr-2" /> Filters
            </Button>
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-2 pt-6 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <Button
                key={cat}
                variant={activeCategory === cat ? "default" : "outline"}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-6 transition-all ${
                  activeCategory === cat 
                    ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(6,182,212,0.4)] border-primary" 
                    : "border-white/10 text-muted-foreground hover:text-white hover:border-primary/50"
                }`}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="container px-4 py-12">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-[300px] w-full rounded-xl bg-card/50" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-3/4 bg-card/50" />
                  <Skeleton className="h-4 w-1/2 bg-card/50" />
                </div>
              </div>
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center text-muted-foreground">
            <div className="h-24 w-24 bg-card rounded-full flex items-center justify-center mb-6">
              <PackageOpen className="w-10 h-10 opacity-50" />
            </div>
            <h3 className="text-xl font-display font-bold text-white mb-2">No items found</h3>
            <p>Try adjusting your search or category filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
