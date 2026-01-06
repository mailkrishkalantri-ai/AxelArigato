import { ProductCard } from "./ProductCard";

// Import generated assets
import imgHoodie from "@assets/generated_images/avant-garde_streetwear_model_in_oversized_hoodie.png";
import imgSneaker from "@assets/generated_images/luxury_deconstructed_sneaker_macro_shot.png";
import imgBag from "@assets/generated_images/futuristic_streetwear_accessory_silver_bag.png";
import imgJacket from "@assets/generated_images/model_in_architectural_structured_jacket.png";

// Mock Data
const PRODUCTS = [
  {
    id: 1,
    name: "Void Hoodie",
    category: "Outerwear",
    price: 450,
    image: imgHoodie,
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 2,
    name: "Proto-Runner",
    category: "Footwear",
    price: 890,
    image: imgSneaker,
    sizes: ["40", "41", "42", "43", "44"],
  },
  {
    id: 3,
    name: "Chrome Satchel",
    category: "Accessories",
    price: 320,
    image: imgBag,
    sizes: ["OS"],
  },
  {
    id: 4,
    name: "Tech Blazer",
    category: "Outerwear",
    price: 1200,
    image: imgJacket,
    sizes: ["48", "50", "52"],
  },
  {
    id: 5,
    name: "Distressed Knit",
    category: "Tops",
    price: 380,
    image: imgHoodie, // Reusing for layout demo
    sizes: ["M", "L"],
  },
  {
    id: 6,
    name: "Modular Vest",
    category: "Outerwear",
    price: 650,
    image: imgJacket, // Reusing for layout demo
    sizes: ["S", "M", "L"],
  },
];

export function ProductGrid() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="flex flex-col gap-12 pt-0">
          {PRODUCTS.filter((_, i) => i % 3 === 0).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="flex flex-col gap-12 pt-20">
          {PRODUCTS.filter((_, i) => i % 3 === 1).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="flex flex-col gap-12 pt-40">
          {PRODUCTS.filter((_, i) => i % 3 === 2).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
      
      <div className="mt-20 flex justify-center">
        <button className="px-8 py-4 border border-black/20 font-mono uppercase text-sm tracking-widest hover:bg-black hover:text-[#FDFBD4] transition-colors">
          Load More Products
        </button>
      </div>
    </div>
  );
}
