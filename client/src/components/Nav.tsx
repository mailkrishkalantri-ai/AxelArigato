import { useState, useEffect, useRef } from "react";
import { Search, ShoppingBag, Menu, X, ArrowRight, CreditCard } from "lucide-react";
import { useLocation } from "wouter";

export function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled || isSearchOpen || isMenuOpen ? "bg-background/90 backdrop-blur-md py-4 border-b border-black/5" : "py-8"} ${isScrolled ? "text-primary" : "mix-blend-difference text-[#FDFBD4]"}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex gap-8 items-center">
            <button onClick={() => setIsMenuOpen(true)} className="hover:opacity-70 transition-opacity">
              <Menu className="w-6 h-6" />
            </button>
          </div>

          <div className="absolute left-1/2 -translate-x-1/2 text-center cursor-pointer" onClick={() => setLocation("/")}>
            <h1 className="font-display font-black text-2xl tracking-tighter uppercase">
              Maison<span className="font-light italic ml-1">Archive</span>
            </h1>
          </div>

          <div className="flex gap-6 items-center">
            <button onClick={() => setIsSearchOpen(true)} className="hover:opacity-70 transition-opacity">
              <Search className="w-5 h-5" />
            </button>
            <button onClick={() => setIsCartOpen(true)} className="hover:opacity-70 transition-opacity relative">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full" />
            </button>
          </div>
        </div>
      </nav>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[100] bg-background p-10 flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300">
          <button onClick={() => setIsSearchOpen(false)} className="absolute top-10 right-10"><X className="w-8 h-8" /></button>
          <input autoFocus placeholder="SEARCH THE ARCHIVE..." className="w-full max-w-4xl bg-transparent border-b-2 border-black text-4xl md:text-7xl font-display font-black uppercase outline-none pb-4" />
          <div className="mt-10 flex gap-4 flex-wrap justify-center font-mono text-xs opacity-50 uppercase">
            <span>Trending:</span>
            <button className="hover:underline">Outerwear</button>
            <button className="hover:underline">Footwear</button>
            <button className="hover:underline">Accessories</button>
          </div>
        </div>
      )}

      {/* Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-black text-[#FDFBD4] p-10 flex flex-col animate-in slide-in-from-left duration-500">
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-10 right-10 text-[#FDFBD4]"><X className="w-8 h-8" /></button>
          <div className="flex-1 flex flex-col justify-center space-y-8">
            {["Shop All", "Collections", "Editorial", "About", "Contact"].map((item) => (
              <button key={item} className="text-6xl md:text-8xl font-display font-black uppercase hover:italic hover:pl-10 transition-all text-left">{item}</button>
            ))}
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-background h-full p-8 flex flex-col animate-in slide-in-from-right duration-500">
            <div className="flex justify-between items-center mb-10">
              <h2 className="font-display font-black text-2xl uppercase">Your Cart</h2>
              <button onClick={() => setIsCartOpen(false)}><X className="w-6 h-6" /></button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-6">
               <div className="flex gap-4 border-b border-black/5 pb-6">
                  <div className="w-24 h-24 bg-black/5" />
                  <div className="flex-1">
                    <h4 className="font-display font-bold uppercase text-sm">Void Hoodie</h4>
                    <p className="font-mono text-[10px] opacity-50 uppercase mt-1">Size: M / Black</p>
                    <p className="font-mono text-xs font-bold mt-4">$450.00</p>
                  </div>
               </div>
            </div>
            <div className="pt-8 border-t border-black space-y-4">
              <div className="flex justify-between font-mono text-xs uppercase">
                <span>Subtotal</span>
                <span>$450.00</span>
              </div>
              <button onClick={() => { setIsCartOpen(false); setLocation("/checkout"); }} className="w-full bg-black text-[#FDFBD4] py-6 font-display font-black uppercase tracking-widest text-sm hover:invert transition-all flex items-center justify-center gap-2">
                Checkout <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
