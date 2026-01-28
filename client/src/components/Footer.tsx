import { Link } from "wouter";
import { Newspaper, ShoppingBag, MessageSquare, Facebook, Twitter, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-white/5 bg-background mt-auto">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-primary rounded-full shadow-[0_0_15px_rgba(6,182,212,0.8)] flex items-center justify-center">
                <span className="font-display font-bold text-background text-lg">H</span>
              </div>
              <span className="font-display font-bold text-xl tracking-wider text-glow">
                HOOPA<span className="text-primary">CONNECT</span>
              </span>
            </div>
            <p className="text-muted-foreground max-w-sm">
              The premier local marketplace for the Valley community. Buy, sell, and connect with neighbors in a secure, futuristic environment.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-bold text-lg text-white">Explore</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                <Newspaper className="w-4 h-4" /> Community News
              </Link>
              <Link href="/marketplace" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                <ShoppingBag className="w-4 h-4" /> Marketplace
              </Link>
              <Link href="/messages" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                <MessageSquare className="w-4 h-4" /> Messages
              </Link>
            </nav>
          </div>

          {/* Contact / Social */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-bold text-lg text-white">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="h-10 w-10 rounded-full bg-card border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-card border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-card border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Hoopa Connect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
