import { useState } from "react";
import { SlidersHorizontal, ChevronDown } from "lucide-react";

export function FilterBar() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Outerwear", "Footwear", "Accessories", "Tops"];

  return (
    <div className="sticky top-0 z-40 w-full backdrop-blur-md bg-background/80 border-b border-primary/10">
      <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full md:w-auto">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-1.5 rounded-full border text-xs font-mono uppercase tracking-wide transition-all ${
                activeFilter === filter
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-transparent text-primary border-primary/20 hover:border-primary"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-muted-foreground uppercase">Sort By:</span>
            <button className="flex items-center gap-1 font-mono text-xs uppercase font-bold hover:underline">
              Newest <ChevronDown className="w-3 h-3" />
            </button>
          </div>
          
          <button className="flex items-center gap-2 px-4 py-1.5 bg-primary text-primary-foreground rounded-full text-xs font-mono uppercase hover:bg-primary/90 transition-colors">
            <SlidersHorizontal className="w-3 h-3" />
            Filter
          </button>
        </div>
      </div>
    </div>
  );
}
