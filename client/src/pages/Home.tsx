import { useEffect } from "react";
import Lenis from "lenis";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { FilterBar } from "@/components/FilterBar";
import { ProductGrid } from "@/components/ProductGrid";
import { LayeredParallax } from "@/components/LayeredParallax";
import { HorizontalSection } from "@/components/HorizontalSection";
import { DevMode } from "@/components/DevMode";

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.1,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-background min-h-screen selection:bg-black selection:text-[#FDFBD4] overflow-x-hidden">
      <Nav />
      <Hero />
      <FilterBar />
      
      <div className="relative z-10 bg-background">
        <ProductGrid />
      </div>

      <LayeredParallax />
      
      <HorizontalSection />
      
      <div className="py-40 bg-background flex flex-col items-center justify-center px-4 text-center">
         <h2 className="font-display font-black text-7xl md:text-9xl uppercase mb-8">JOIN THE<br/><span className="text-stroke">ARCHIVE</span></h2>
         <p className="font-mono text-sm mb-12 max-w-lg opacity-60 uppercase tracking-widest">Subscribe to receive early access to the next drop and exclusive editorial content.</p>
         <div className="w-full max-w-md flex border-b border-black pb-2">
            <input type="email" placeholder="EMAIL ADDRESS" className="flex-1 bg-transparent font-mono text-sm outline-none uppercase" />
            <button className="font-mono text-sm font-bold uppercase hover:opacity-50 transition-opacity">Subscribe</button>
         </div>
      </div>

      <footer className="py-20 bg-black text-[#FDFBD4] relative z-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
            <div className="col-span-1 md:col-span-2">
              <h2 className="font-display font-bold text-4xl mb-6 uppercase tracking-tighter">Maison Archive</h2>
              <p className="font-mono text-xs opacity-60 max-w-sm mx-auto md:mx-0 uppercase leading-relaxed">
                Curated archival fashion from the avant-garde. Deconstructed luxury for the modern collector. EST. 2024.
              </p>
            </div>
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] mb-8 opacity-40">Navigation</h4>
              <ul className="space-y-4 font-mono text-xs uppercase tracking-tighter">
                <li><a href="#" className="hover:line-through">Shop All</a></li>
                <li><a href="#" className="hover:line-through">Collections</a></li>
                <li><a href="#" className="hover:line-through">Editorial</a></li>
                <li><a href="#" className="hover:line-through">About</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] mb-8 opacity-40">Social</h4>
              <ul className="space-y-4 font-mono text-xs uppercase tracking-tighter">
                <li><a href="#" className="hover:line-through">Instagram</a></li>
                <li><a href="#" className="hover:line-through">Twitter</a></li>
                <li><a href="#" className="hover:line-through">Email</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-[10px] opacity-30 uppercase tracking-[0.2em]">
            <p>© 2024 Maison Archive / All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
            </div>
          </div>
        </div>
      </footer>

      <DevMode />
    </div>
  );
}
