import { useState } from "react";
import { ArrowLeft, Lock, CreditCard, ChevronRight } from "lucide-react";
import { useLocation } from "wouter";

export default function Checkout() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-background text-primary selection:bg-black selection:text-[#FDFBD4]">
      <div className="container mx-auto px-6 py-10">
        <button onClick={() => setLocation("/")} className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest hover:opacity-50 transition-opacity mb-20">
          <ArrowLeft className="w-3 h-3" /> Back to Archive
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          <div className="lg:col-span-7 space-y-12">
            <div className="flex gap-4 font-mono text-[10px] uppercase tracking-widest border-b border-black/5 pb-4">
              <span className={step >= 1 ? "font-bold" : "opacity-30"}>01 Shipping</span>
              <ChevronRight className="w-3 h-3 opacity-30" />
              <span className={step >= 2 ? "font-bold" : "opacity-30"}>02 Payment</span>
              <ChevronRight className="w-3 h-3 opacity-30" />
              <span className={step >= 3 ? "font-bold" : "opacity-30"}>03 Confirm</span>
            </div>

            {step === 1 && (
              <div className="space-y-8 animate-in fade-in duration-500">
                <h2 className="font-display font-black text-4xl uppercase">Shipping Details</h2>
                <div className="grid grid-cols-2 gap-4">
                  <input placeholder="FIRST NAME" className="col-span-1 bg-transparent border-b border-black py-4 font-mono text-xs outline-none uppercase" />
                  <input placeholder="LAST NAME" className="col-span-1 bg-transparent border-b border-black py-4 font-mono text-xs outline-none uppercase" />
                  <input placeholder="ADDRESS" className="col-span-2 bg-transparent border-b border-black py-4 font-mono text-xs outline-none uppercase" />
                  <input placeholder="CITY" className="col-span-1 bg-transparent border-b border-black py-4 font-mono text-xs outline-none uppercase" />
                  <input placeholder="POSTAL CODE" className="col-span-1 bg-transparent border-b border-black py-4 font-mono text-xs outline-none uppercase" />
                </div>
                <button onClick={() => setStep(2)} className="w-full bg-black text-[#FDFBD4] py-6 font-display font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2">
                  Continue to Payment <ArrowLeft className="w-4 h-4 rotate-180" />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8 animate-in fade-in duration-500">
                <h2 className="font-display font-black text-4xl uppercase">Payment</h2>
                <div className="p-10 border border-black space-y-6">
                  <div className="flex justify-between items-center mb-6">
                    <CreditCard className="w-6 h-6" />
                    <div className="flex gap-2 opacity-30 font-mono text-[10px]">
                      <span>VISA</span> <span>MC</span> <span>AMEX</span>
                    </div>
                  </div>
                  <input placeholder="CARD NUMBER" className="w-full bg-transparent border-b border-black py-4 font-mono text-xs outline-none uppercase" />
                  <div className="grid grid-cols-2 gap-4">
                    <input placeholder="MM / YY" className="bg-transparent border-b border-black py-4 font-mono text-xs outline-none uppercase" />
                    <input placeholder="CVC" className="bg-transparent border-b border-black py-4 font-mono text-xs outline-none uppercase" />
                  </div>
                </div>
                <button onClick={() => setStep(3)} className="w-full bg-black text-[#FDFBD4] py-6 font-display font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2">
                  Place Order <Lock className="w-4 h-4" />
                </button>
              </div>
            )}

            {step === 3 && (
              <div className="text-center py-20 space-y-6 animate-in zoom-in duration-700">
                <div className="w-20 h-20 bg-black text-[#FDFBD4] rounded-full flex items-center justify-center mx-auto mb-10">
                  <Lock className="w-8 h-8" />
                </div>
                <h2 className="font-display font-black text-6xl uppercase">Order Confirmed</h2>
                <p className="font-mono text-sm opacity-60 uppercase tracking-widest">Archive Reference: #MA-2024-001</p>
                <button onClick={() => setLocation("/")} className="mt-10 px-10 py-4 border border-black font-mono text-xs uppercase hover:bg-black hover:text-[#FDFBD4] transition-all">Return to Home</button>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-10 p-10 bg-black text-[#FDFBD4] space-y-8">
              <h3 className="font-display font-bold uppercase text-lg">Order Summary</h3>
              <div className="space-y-4 font-mono text-xs uppercase opacity-70">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>$450.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between border-t border-white/20 pt-4 text-[#FDFBD4] font-bold">
                  <span>Total</span>
                  <span>$450.00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
