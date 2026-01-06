import { useState, useEffect } from "react";
import { Edit2, Save, Plus, Trash2, X, Image as ImageIcon, Layout, Lock, Key } from "lucide-react";

export function DevMode() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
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

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-md flex items-center justify-center">
        <div className="bg-[#FDFBD4] p-10 border border-black w-full max-w-sm space-y-6 shadow-2xl">
          <div className="flex justify-between items-center">
             <h2 className="font-display font-black uppercase text-xl">Vault Access</h2>
             <button onClick={() => setIsOpen(false)}><X className="w-5 h-5" /></button>
          </div>
          <div className="relative">
            <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-30" />
            <input 
              type="password"
              placeholder="ENTER PASSCODE"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border border-black p-4 pl-12 font-mono text-xs outline-none"
            />
          </div>
          <button 
            onClick={() => password === "admin" && setIsAuthenticated(true)}
            className="w-full bg-black text-[#FDFBD4] py-4 font-display font-bold uppercase text-xs"
          >
            Authenticate
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex justify-end">
      <div className="w-full md:w-[450px] bg-[#FDFBD4] border-l border-black h-full overflow-hidden flex flex-col shadow-2xl animate-in slide-in-from-right duration-500">
        <div className="p-6 border-b border-black flex justify-between items-center bg-black text-[#FDFBD4]">
          <h2 className="font-display font-bold uppercase tracking-widest text-sm flex items-center gap-2">
            <Layout className="w-4 h-4" /> Editorial Control
          </h2>
          <div className="flex gap-4">
             <button onClick={() => setIsAuthenticated(false)} className="opacity-50 hover:opacity-100"><Lock className="w-4 h-4" /></button>
             <button onClick={() => setIsOpen(false)}><X className="w-5 h-5" /></button>
          </div>
        </div>

        <div className="flex border-b border-black bg-black/5">
          {["inventory", "narrative", "system", "analytics"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 text-[9px] font-mono uppercase tracking-tighter ${
                activeTab === tab ? "bg-black text-[#FDFBD4]" : "hover:bg-black/10 text-black"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-10">
          {activeTab === "inventory" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="font-display font-bold uppercase text-xs">Stock Management</h3>
                <button className="flex items-center gap-1 text-[10px] font-mono bg-black text-[#FDFBD4] px-3 py-1 uppercase hover:invert transition-all"><Plus className="w-3 h-3" /> New Listing</button>
              </div>
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="group p-4 border border-black/10 hover:border-black transition-all bg-white/30">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex gap-4">
                        <div className="w-16 h-16 bg-black/5 border border-black/10 flex items-center justify-center">
                           <ImageIcon className="w-4 h-4 opacity-20" />
                        </div>
                        <div>
                           <input className="block bg-transparent font-display font-bold uppercase text-sm outline-none" defaultValue="Void Hoodie v.01" />
                           <input className="block bg-transparent font-mono text-[10px] opacity-50 outline-none" defaultValue="Outerwear" />
                        </div>
                      </div>
                      <button className="p-1 hover:text-red-500 transition-colors"><Trash2 className="w-3 h-3" /></button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div>
                          <label className="text-[8px] font-mono uppercase opacity-40">Price (USD)</label>
                          <input className="w-full bg-transparent border-b border-black/10 font-mono text-xs py-1" defaultValue="450.00" />
                       </div>
                       <div>
                          <label className="text-[8px] font-mono uppercase opacity-40">Stock Level</label>
                          <input className="w-full bg-transparent border-b border-black/10 font-mono text-xs py-1" defaultValue="12" />
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "narrative" && (
            <div className="space-y-8">
              <h3 className="font-display font-bold uppercase text-xs">Homepage Narrative</h3>
              <div className="space-y-6">
                 <div className="p-6 border border-black bg-white space-y-4">
                    <label className="text-[9px] font-mono uppercase block">Hero Display</label>
                    <textarea className="w-full bg-transparent text-3xl font-display font-black uppercase outline-none resize-none leading-none" defaultValue="ARCHIVE SALE" />
                    <input className="w-full bg-transparent font-mono text-[10px] border-b border-black/10 pb-2" defaultValue="Spring / Summer '24 Editorial" />
                 </div>
                 <div className="p-6 border border-black/10 bg-white/50 space-y-4">
                    <label className="text-[9px] font-mono uppercase block">Featured Banner</label>
                    <div className="aspect-video bg-black/5 flex items-center justify-center border border-dashed border-black/20 text-[10px] font-mono opacity-40 cursor-pointer hover:bg-black/10 transition-colors">
                       REPLACE ASSET (1920x1080)
                    </div>
                 </div>
              </div>
            </div>
          )}

          {activeTab === "system" && (
            <div className="space-y-8">
               <h3 className="font-display font-bold uppercase text-xs">VFX & Performance</h3>
               <div className="space-y-8">
                  {[
                    { label: "Motion Dampening", val: 45 },
                    { label: "Lens Distortion", val: 12 },
                    { label: "Grain Frequency", val: 88 },
                    { label: "Parallax Scale", val: 65 }
                  ].map((ctrl) => (
                    <div key={ctrl.label} className="space-y-3">
                       <div className="flex justify-between font-mono text-[9px] uppercase">
                          <span>{ctrl.label}</span>
                          <span>{ctrl.val}%</span>
                       </div>
                       <div className="h-[2px] bg-black/10 relative">
                          <div className="absolute inset-y-0 left-0 bg-black" style={{ width: `${ctrl.val}%` }} />
                          <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-black rounded-full border border-[#FDFBD4] cursor-pointer shadow-lg" style={{ left: `${ctrl.val}%`, marginLeft: '-8px' }} />
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="space-y-6">
               <h3 className="font-display font-bold uppercase text-xs">Real-time Metrics</h3>
               <div className="grid grid-cols-2 gap-4">
                  <div className="p-6 border border-black bg-white">
                     <span className="text-[9px] font-mono opacity-50 uppercase">Active Curators</span>
                     <div className="text-3xl font-display font-black mt-2">1,242</div>
                  </div>
                  <div className="p-6 border border-black bg-white">
                     <span className="text-[9px] font-mono opacity-50 uppercase">Archive Value</span>
                     <div className="text-3xl font-display font-black mt-2">$244k</div>
                  </div>
               </div>
               <div className="h-40 border border-black bg-black flex items-end p-4 gap-1">
                  {[40, 70, 45, 90, 65, 80, 55, 30, 85, 95].map((h, i) => (
                    <div key={i} className="flex-1 bg-[#FDFBD4]/20 hover:bg-[#FDFBD4] transition-colors" style={{ height: `${h}%` }} />
                  ))}
               </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-black bg-white shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
          <button className="w-full bg-black text-[#FDFBD4] py-6 font-display font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:invert transition-all">
            <Save className="w-4 h-4" /> Synchronize Changes
          </button>
        </div>
      </div>
    </div>
  );
}
