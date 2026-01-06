import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Edit2, Save, Plus, Trash2, X, Image as ImageIcon, Layout, Type } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function DevMode() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("products");
  
  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-[100] w-12 h-12 bg-black text-[#FDFBD4] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
      >
        <Edit2 className="w-5 h-5" />
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex items-end md:items-stretch justify-end">
      <div className="w-full md:w-[400px] bg-[#FDFBD4] border-l border-black h-full overflow-hidden flex flex-col shadow-2xl">
        <div className="p-6 border-b border-black flex justify-between items-center bg-black text-[#FDFBD4]">
          <h2 className="font-display font-bold uppercase tracking-widest text-sm flex items-center gap-2">
            <Layout className="w-4 h-4" /> Dev Mode
          </h2>
          <button onClick={() => setIsOpen(false)}><X className="w-5 h-5" /></button>
        </div>

        <div className="flex border-b border-black bg-black/5">
          {["products", "content", "vfx"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 text-[10px] font-mono uppercase tracking-tighter ${
                activeTab === tab ? "bg-black text-[#FDFBD4]" : "hover:bg-black/10"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {activeTab === "products" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="font-display font-bold uppercase text-xs">Inventory</h3>
                <button className="flex items-center gap-1 text-[10px] font-mono bg-black text-[#FDFBD4] px-2 py-1 uppercase"><Plus className="w-3 h-3" /> Add Item</button>
              </div>
              {[1, 2, 3].map((i) => (
                <div key={i} className="group p-4 border border-black/10 hover:border-black transition-colors space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-12 bg-black/5 flex items-center justify-center border border-black/10">
                      <ImageIcon className="w-4 h-4 opacity-20" />
                    </div>
                    <div className="flex gap-2">
                      <button className="p-1 hover:text-red-500"><Trash2 className="w-3 h-3" /></button>
                    </div>
                  </div>
                  <input className="w-full bg-transparent border-b border-black/20 focus:border-black text-xs font-mono outline-none py-1" placeholder="Product Name" />
                  <input className="w-full bg-transparent border-b border-black/20 focus:border-black text-xs font-mono outline-none py-1" placeholder="Price" />
                </div>
              ))}
            </div>
          )}

          {activeTab === "content" && (
            <div className="space-y-6">
              <h3 className="font-display font-bold uppercase text-xs">Page Sections</h3>
              <div className="space-y-4">
                <div className="p-4 border border-black bg-white/50 space-y-2">
                  <span className="text-[9px] font-mono uppercase opacity-50">Hero Headline</span>
                  <textarea className="w-full bg-transparent text-xl font-display font-black uppercase outline-none resize-none" defaultValue="ARCHIVE SALE" rows={2} />
                </div>
                <div className="p-4 border border-black/10 hover:border-black transition-colors">
                  <span className="text-[9px] font-mono uppercase opacity-50">Banner 01</span>
                  <div className="mt-2 h-20 bg-black/5 flex items-center justify-center border border-dashed border-black/20">
                    <span className="text-[10px] font-mono">Upload Image</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "vfx" && (
            <div className="space-y-6">
              <h3 className="font-display font-bold uppercase text-xs">Animation Controls</h3>
              <div className="space-y-4">
                {["Parallax Intensity", "Scroll Smoothness", "Grain Density", "Tilt Sensitivity"].map((label) => (
                  <div key={label} className="space-y-2">
                    <div className="flex justify-between text-[10px] font-mono uppercase">
                      <span>{label}</span>
                      <span>85%</span>
                    </div>
                    <div className="h-1 bg-black/10 relative">
                      <div className="absolute inset-y-0 left-0 bg-black w-[85%]" />
                      <div className="absolute top-1/2 -translate-y-1/2 left-[85%] w-3 h-3 bg-black rounded-full border-2 border-[#FDFBD4]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-black bg-white">
          <button className="w-full bg-black text-[#FDFBD4] py-4 font-display font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:invert transition-all">
            <Save className="w-4 h-4" /> Publish Changes
          </button>
        </div>
      </div>
    </div>
  );
}
