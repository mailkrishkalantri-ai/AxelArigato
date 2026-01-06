import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import imgSneaker from "@assets/generated_images/luxury_deconstructed_sneaker_macro_shot.png";
import imgBag from "@assets/generated_images/futuristic_streetwear_accessory_silver_bag.png";

gsap.registerPlugin(ScrollTrigger);

export function HorizontalSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pin = gsap.fromTo(
      sectionRef.current,
      { translateX: 0 },
      {
        translateX: "-200vw",
        ease: "none",
        duration: 1,
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "2000 top",
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
        },
      }
    );
    return () => {
      pin.kill();
    };
  }, []);

  return (
    <div ref={triggerRef} className="overflow-hidden">
      <div ref={sectionRef} className="flex h-screen w-[300vw] relative bg-[#1a1a1a]">
        <div className="w-screen h-full flex items-center justify-center p-20">
          <div className="grid grid-cols-2 gap-20 items-center">
            <h2 className="font-display font-black text-8xl text-[#FDFBD4] uppercase leading-none">
              THE<br/>PROCESS
            </h2>
            <p className="font-mono text-lg text-[#FDFBD4]/60 max-w-sm">
              Archiving is not just storage. It is the preservation of a moment in design history. Every stitch documented.
            </p>
          </div>
        </div>

        <div className="w-screen h-full flex items-center justify-center p-20 bg-black">
          <div className="relative w-full h-full flex items-center justify-center">
             <img src={imgSneaker} alt="Sneaker" className="h-4/5 w-auto object-contain z-10" />
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display font-black text-[20vw] text-white/5 whitespace-nowrap">DETAIL 001</div>
          </div>
        </div>

        <div className="w-screen h-full flex items-center justify-center p-20 bg-[#FDFBD4]">
          <div className="grid grid-cols-2 gap-10">
            <img src={imgBag} alt="Bag" className="w-full h-full object-cover grayscale" />
            <div className="flex flex-col justify-end p-10 border border-black">
              <h3 className="font-display font-bold text-4xl uppercase mb-4">ACCESSORY ARCHIVE</h3>
              <p className="font-mono text-sm uppercase tracking-tighter">Limited Release / 042 Units</p>
              <button className="mt-8 bg-black text-[#FDFBD4] py-4 uppercase font-mono text-xs">View Collection</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
