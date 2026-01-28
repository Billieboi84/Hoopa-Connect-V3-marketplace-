import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Newspaper, TrendingUp, ShieldCheck } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: products, isLoading } = useProducts();
  
  // Show only first 6 products as featured
  const featuredProducts = products?.slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* Cyberpunk city night landscape */}
          <img 
            src="https://images.unsplash.com/photo-1577017040065-650ee4d43339?q=80&w=2070&auto=format&fit=crop" 
            alt="City Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/60 to-background" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
        </div>

        <div className="container relative z-10 px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-xs font-medium text-primary uppercase tracking-widest">Valley Network Online</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-black text-white mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-6 duration-1000">
            THE FUTURE OF <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-cyan-400 to-blue-500 text-glow">LOCAL TRADE</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-light animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            Connect with your community in the Valley. Buy unique items, sell your gear, and stay updated with local news in a secure, verified environment.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
            <Link href="/marketplace">
              <Button size="lg" className="h-12 px-8 text-lg font-bold bg-primary hover:bg-primary/90 shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all">
                Explore Market
              </Button>
            </Link>
            <Link href="/create-listing">
              <Button size="lg" variant="outline" className="h-12 px-8 text-lg border-white/20 hover:border-primary text-white hover:text-primary hover:bg-primary/10">
                Start Selling
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Community News Ticker / Banner */}
      <div className="bg-card border-y border-white/5 py-4 overflow-hidden">
        <div className="container px-4 flex items-center gap-4">
          <div className="flex items-center gap-2 text-primary font-display font-bold whitespace-nowrap">
            <Newspaper className="w-5 h-5" />
            LATEST NEWS
          </div>
          <div className="h-6 w-px bg-white/10" />
          <div className="overflow-hidden relative flex-1">
            <p className="text-sm text-muted-foreground truncate animate-pulse">
              New community center opening this Friday • Road maintenance scheduled for Sector 7 • Hoopa Valley annual car show registration now open
            </p>
          </div>
        </div>
      </div>

      {/* Featured Categories */}
      <section className="py-20 bg-background">
        <div className="container px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-display font-bold text-white mb-2">Featured Listings</h2>
              <p className="text-muted-foreground">Fresh items from your neighbors</p>
            </div>
            <Link href="/marketplace">
              <Button variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10 gap-2">
                View All <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="h-[300px] w-full rounded-xl bg-muted/20" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-3/4 bg-muted/20" />
                    <Skeleton className="h-4 w-1/2 bg-muted/20" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts?.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
              {(!featuredProducts || featuredProducts.length === 0) && (
                <div className="col-span-full py-12 text-center text-muted-foreground border border-dashed border-white/10 rounded-xl">
                  No items listed yet. Be the first to post!
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 border-t border-white/5 bg-black/20">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-card/50 border border-white/5 hover:border-primary/30 transition-colors">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-2">Verified Locals</h3>
              <p className="text-muted-foreground">Every member is verified to ensure a safe and trustworthy community environment.</p>
            </div>
            <div className="p-6 rounded-2xl bg-card/50 border border-white/5 hover:border-primary/30 transition-colors">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-2">Fair Pricing</h3>
              <p className="text-muted-foreground">Community-driven pricing ensures you get the best deals on artwork, tools, and more.</p>
            </div>
            <div className="p-6 rounded-2xl bg-card/50 border border-white/5 hover:border-primary/30 transition-colors">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Newspaper className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-2">Community First</h3>
              <p className="text-muted-foreground">More than just a marketplace. Stay connected with news, events, and forum discussions.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
