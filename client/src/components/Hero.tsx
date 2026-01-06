import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroBg from "@assets/generated_images/abstract_kinetic_typography_texture.png";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef1 = useRef<HTMLHeadingElement>(null);
  const textRef2 = useRef<HTMLHeadingElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background parallax
      gsap.to(bgRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Text split animation
      gsap.fromTo(
        textRef1.current,
        { x: -100, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.5, ease: "power4.out" }
      );
      
      gsap.fromTo(
        textRef2.current,
        { x: 100, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.5, ease: "power4.out", delay: 0.2 }
      );

      // Scroll split
      gsap.to(textRef1.current, {
        x: -200,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(textRef2.current, {
        x: 200,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[90vh] w-full overflow-hidden flex flex-col justify-center items-center bg-background"
    >
      <div className="absolute inset-0 z-0 opacity-20">
        <img
          ref={bgRef}
          src={heroBg}
          alt="Texture"
          className="w-full h-[120%] object-cover object-center -mt-20 filter grayscale contrast-150"
        />
      </div>

      <div className="z-10 relative mix-blend-darken flex flex-col items-center">
        <h1
          ref={textRef1}
          className="font-display font-black text-[15vw] leading-[0.8] tracking-tighter text-primary whitespace-nowrap"
        >
          ARCHIVE
        </h1>
        <h1
          ref={textRef2}
          className="font-display font-black text-[15vw] leading-[0.8] tracking-tighter text-transparent text-stroke whitespace-nowrap italic pr-20"
        >
          —SALE
        </h1>
      </div>

      <div className="absolute bottom-12 left-0 w-full px-6 flex justify-between items-end font-mono text-xs uppercase tracking-widest opacity-60">
        <div>
          <p>Collection 004</p>
          <p>Spring / Summer '24</p>
        </div>
        <div className="text-right">
          <p>Scroll to Explore</p>
          <p>↓</p>
        </div>
      </div>
    </div>
  );
}
