import { useState, useEffect } from "react";
import { Search, ShoppingBag, Menu, X } from "lucide-react";

export function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 mix-blend-difference text-[#FDFBD4] ${
        isScrolled ? "py-4" : "py-8"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex gap-8 items-center">
          <button className="hover:opacity-70 transition-opacity">
            <Menu className="w-6 h-6" />
          </button>
          <span className="hidden md:block font-mono text-xs tracking-widest uppercase opacity-70">
            Est. 2024
          </span>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 text-center">
          <h1 className="font-display font-black text-2xl tracking-tighter uppercase">
            Maison<span className="font-light italic ml-1">Archive</span>
          </h1>
        </div>

        <div className="flex gap-6 items-center">
          <button className="hover:opacity-70 transition-opacity">
            <Search className="w-5 h-5" />
          </button>
          <button className="hover:opacity-70 transition-opacity relative">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#FDFBD4] rounded-full animate-pulse" />
          </button>
          <span className="hidden md:block font-mono text-xs">cart (0)</span>
        </div>
      </div>
    </nav>
  );
}
