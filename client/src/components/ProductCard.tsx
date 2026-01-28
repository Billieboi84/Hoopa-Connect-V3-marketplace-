import { Link } from "wouter";
import { type Product } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";
import { MapPin, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product & { seller?: { firstName: string | null; lastName: string | null } };
}

export function ProductCard({ product }: ProductCardProps) {
  // Use first image or fallback
  const displayImage = product.images?.[0] || "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070";

  return (
    <Link href={`/products/${product.id}`} className="block group">
      <article className="h-full bg-card rounded-xl overflow-hidden border border-white/5 transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] hover:-translate-y-1 flex flex-col">
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img 
            src={displayImage} 
            alt={product.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-2 right-2">
            <Badge variant="secondary" className="bg-black/70 backdrop-blur text-primary border-primary/30">
              {product.category}
            </Badge>
          </div>
          {product.status === "sold" && (
             <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm">
               <span className="font-display font-bold text-2xl text-red-500 border-4 border-red-500 px-4 py-2 -rotate-12 uppercase">
                 SOLD
               </span>
             </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1 gap-2">
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-body font-semibold text-lg leading-tight text-white group-hover:text-primary transition-colors line-clamp-1">
              {product.title}
            </h3>
            <span className="font-display font-bold text-lg text-primary shrink-0">
              ${(product.price / 100).toLocaleString()}
            </span>
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2 mb-2 flex-1">
            {product.description}
          </p>

          <div className="flex items-center justify-between text-xs text-muted-foreground mt-auto pt-3 border-t border-white/5">
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3 text-primary/70" />
              <span className="truncate max-w-[100px]">{product.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>
                {product.createdAt ? formatDistanceToNow(new Date(product.createdAt), { addSuffix: true }) : 'Just now'}
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
