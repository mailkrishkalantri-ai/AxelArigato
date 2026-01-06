import { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { Plus } from "lucide-react";

interface ProductProps {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  imageAlt?: string;
  sizes: string[];
}

export function ProductCard({ product }: { product: ProductProps }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const quickAddRef = useRef<HTMLDivElement>(null);
  
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Entrance animation
    gsap.fromTo(
      cardRef.current,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top bottom-=100",
        },
      }
    );
  }, []);

  useEffect(() => {
    if (isHovered) {
      gsap.to(quickAddRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.4,
        ease: "power2.out",
      });
      gsap.to(imageRef.current, {
        scale: 1.05,
        duration: 0.6,
        ease: "power2.out",
      });
    } else {
      gsap.to(quickAddRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
      });
      gsap.to(imageRef.current, {
        scale: 1,
        duration: 0.6,
        ease: "power2.out",
      });
    }
  }, [isHovered]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;

    gsap.to(cardRef.current, {
      rotationY: x * 10,
      rotationX: -y * 10,
      transformPerspective: 1000,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    gsap.to(cardRef.current, {
      rotationY: 0,
      rotationX: 0,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  return (
    <div
      ref={cardRef}
      className="group relative w-full mb-12"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-[#f0eed0]">
        {/* Main Image */}
        <img
          ref={imageRef}
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
        />

        {/* Secondary Image / Overlay for Hover */}
        <div 
          className={`absolute inset-0 bg-black/10 transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`} 
        />

        {/* Quick Add Overlay */}
        <div
          ref={quickAddRef}
          className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 p-4 translate-y-4 opacity-0"
        >
          <div className="flex justify-between items-center mb-2">
            <span className="font-mono text-xs uppercase text-white">Quick Add</span>
          </div>
          <div className="flex gap-2">
            {product.sizes.map((size) => (
              <button
                key={size}
                className="w-8 h-8 flex items-center justify-center text-xs font-mono border border-white/30 text-white hover:bg-white hover:text-black transition-colors"
              >
                {size}
              </button>
            ))}
          </div>
        </div>
        
        {/* Category Tag */}
        <div className="absolute top-4 left-4 bg-black/80 text-[#FDFBD4] px-2 py-1 text-[10px] font-mono uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {product.category}
        </div>
      </div>

      <div className="mt-4 flex justify-between items-start">
        <div>
          <h3 className="font-display font-bold text-lg uppercase leading-none mb-1 group-hover:text-stroke transition-colors">
            {product.name}
          </h3>
          <p className="font-mono text-xs text-muted-foreground">
            Archive '23
          </p>
        </div>
        <div className="text-right">
          <p className="font-mono text-sm font-bold">${product.price}</p>
          <button className="mt-2 p-1 rounded-full border border-black/10 hover:bg-black hover:text-[#FDFBD4] transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
