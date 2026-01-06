import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import imgJacket from "@assets/generated_images/model_in_architectural_structured_jacket.png";

gsap.registerPlugin(ScrollTrigger);

export function LayeredParallax() {
  const containerRef = useRef<HTMLDivElement>(null);
  const layer1Ref = useRef<HTMLDivElement>(null);
  const layer2Ref = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(layer1Ref.current, {
        y: -150,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          scrub: true,
          start: "top bottom",
          end: "bottom top",
        }
      });

      gsap.to(layer2Ref.current, {
        y: 150,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          scrub: true,
          start: "top bottom",
          end: "bottom top",
        }
      });

      gsap.fromTo(textRef.current, 
        { scale: 0.8, opacity: 0 },
        { 
          scale: 1, 
          opacity: 1, 
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            end: "center center",
            scrub: true,
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative h-[120vh] w-full overflow-hidden bg-black flex items-center justify-center">
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
        <div className="grid grid-cols-12 h-full w-full">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="border-r border-white/5 h-full" />
          ))}
        </div>
      </div>

      <div ref={layer1Ref} className="absolute top-1/4 left-10 w-1/3 aspect-[3/4] z-10">
        <img src={imgJacket} alt="Fashion" className="w-full h-full object-cover filter contrast-125" />
      </div>

      <div ref={layer2Ref} className="absolute bottom-1/4 right-10 w-1/4 aspect-[3/4] z-10">
        <img src={imgJacket} alt="Fashion" className="w-full h-full object-cover filter grayscale" />
      </div>

      <div className="z-20 text-center px-4">
        <h2 ref={textRef} className="font-display font-black text-[12vw] leading-none text-[#FDFBD4] uppercase mix-blend-difference">
          CRAFTED<br/><span className="italic text-stroke">VISION</span>
        </h2>
      </div>
    </div>
  );
}
