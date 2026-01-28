import { useProduct, useDeleteProduct } from "@/hooks/use-products";
import { useRoute, Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Loader2, ArrowLeft, MessageSquare, ShieldCheck, MapPin, Tag, Share2, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { formatDistanceToNow } from "date-fns";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useCreateMessage } from "@/hooks/use-messages";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function ProductDetails() {
  const [match, params] = useRoute("/products/:id");
  const id = params ? parseInt(params.id) : 0;
  const { data: product, isLoading, error } = useProduct(id);
  const { user } = useAuth();
  const deleteProduct = useDeleteProduct();
  const [, setLocation] = useLocation();
  const sendMessage = useCreateMessage();
  const [messageContent, setMessageContent] = useState("");
  const [isMessageOpen, setIsMessageOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <Link href="/marketplace">
          <Button variant="outline">Back to Marketplace</Button>
        </Link>
      </div>
    );
  }

  const isOwner = user?.id === product.sellerId;
  const displayImage = product.images?.[0] || "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070";

  const handleDelete = () => {
    deleteProduct.mutate(id, {
      onSuccess: () => setLocation("/marketplace"),
    });
  };

  const handleSendMessage = () => {
    if (!messageContent.trim()) return;
    sendMessage.mutate({
      productId: product.id,
      receiverId: product.sellerId,
      content: messageContent,
    }, {
      onSuccess: () => {
        setIsMessageOpen(false);
        setMessageContent("");
      }
    });
  };

  return (
    <div className="min-h-screen bg-background py-8 pb-20">
      <div className="container px-4 max-w-6xl">
        <Link href="/marketplace" className="inline-flex items-center text-muted-foreground hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Marketplace
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Images */}
          <div className="space-y-4">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-card relative shadow-2xl">
              <img 
                src={displayImage} 
                alt={product.title} 
                className="w-full h-full object-cover"
              />
              {product.status === "sold" && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm">
                  <span className="font-display font-bold text-4xl text-red-500 border-4 border-red-500 px-6 py-3 -rotate-12 uppercase tracking-wider">
                    SOLD
                  </span>
                </div>
              )}
            </div>
            {/* Thumbnails placeholder if multiple images */}
            {/* <div className="grid grid-cols-4 gap-4">...</div> */}
          </div>

          {/* Right Column: Info */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center justify-between mb-2">
                <Badge variant="outline" className="text-primary border-primary/30 px-3 py-1">
                  {product.category}
                </Badge>
                <div className="flex gap-2">
                  {isOwner && (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10">
                          <Trash2 className="w-5 h-5" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete listing?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently remove your listing from the marketplace.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                  <Button variant="ghost" size="icon">
                    <Share2 className="w-5 h-5 text-muted-foreground" />
                  </Button>
                </div>
              </div>

              <h1 className="text-4xl font-display font-bold text-white mb-2">{product.title}</h1>
              <div className="text-3xl font-bold text-primary text-glow mb-4">
                ${(product.price / 100).toLocaleString()}
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1 bg-white/5 px-3 py-1.5 rounded-full">
                  <MapPin className="w-4 h-4 text-primary" /> {product.location}
                </div>
                <div className="flex items-center gap-1 bg-white/5 px-3 py-1.5 rounded-full">
                  <Tag className="w-4 h-4 text-primary" /> {product.status}
                </div>
                <div className="flex items-center gap-1 bg-white/5 px-3 py-1.5 rounded-full">
                  Updated {formatDistanceToNow(new Date(product.createdAt!), { addSuffix: true })}
                </div>
              </div>
            </div>

            <Separator className="bg-white/10" />

            {/* Seller Info */}
            <div className="bg-card/50 border border-white/5 p-6 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12 border-2 border-primary/30">
                  <AvatarImage src={product.seller?.profileImageUrl || undefined} />
                  <AvatarFallback className="bg-primary/20 text-primary font-bold">
                    {product.seller?.firstName?.charAt(0) || "U"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold text-white text-lg">
                    {product.seller?.firstName} {product.seller?.lastName}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-primary">
                    <ShieldCheck className="w-3 h-3" /> Verified Seller
                  </div>
                </div>
              </div>

              {!isOwner && product.status !== 'sold' && (
                <Dialog open={isMessageOpen} onOpenChange={setIsMessageOpen}>
                  <DialogTrigger asChild>
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                      <MessageSquare className="w-4 h-4 mr-2" /> Message
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Message Seller</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 pt-4">
                      <Textarea 
                        placeholder="Hi, is this still available?" 
                        value={messageContent}
                        onChange={(e) => setMessageContent(e.target.value)}
                        className="min-h-[120px]"
                      />
                      <Button 
                        className="w-full" 
                        onClick={handleSendMessage}
                        disabled={sendMessage.isPending || !messageContent.trim()}
                      >
                        {sendMessage.isPending ? "Sending..." : "Send Message"}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              )}
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Description</h3>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
