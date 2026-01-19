import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import textdet2_converted from '../assets/Images/textdet2_converted.webp'
gsap.registerPlugin(ScrollTrigger);

const Textdet = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in the text elements
      gsap.from(".animate-text", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });

      // Subtle scale up for the background/image area
      gsap.from(imageRef.current, {
        scale: 1.1,
        duration: 2,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative min-h-[90vh] flex items-center overflow-hidden bg-stone-50 py-15 sm:py-22 lg:py-30"
    >
      {/* Background Decorative Element */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-stone-200/50 hidden lg:block" />

      <div className="container mx-auto px-6 lg:px-12 z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Text Content */}
          <div className="w-full lg:w-3/5" ref={textRef}>
            <div className="inline-block px-4 py-1 mb-6 border border-amber-600/30 rounded-full">
              <span className="text-amber-700 font-medium text-sm tracking-widest uppercase">
                Factory Direct Excellence
              </span>
            </div>
            
            <h1 className="animate-text text-4xl md:text-6xl font-serif text-slate-900 leading-tight mb-6">
              No Middlemen. No Markups. <br />
              <span className="text-amber-700 italic font-light text-3xl md:text-5xl block mt-2">
                Just Honest, Factory-Direct Kitchens.
              </span>
            </h1>

            <p className="animate-text text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed mb-10">
              At <span className="font-semibold text-slate-800">Aashiana Interiors</span>, 
              we don’t just build cabinets. We build the space where families grow, 
              memories are made, and meals turn into moments — with honesty, 
              craftsmanship, and zero middlemen.
            </p>

            <div className="animate-text flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-(--tertiary-color-dark) hover:bg-(--tertiary-color) text-white hover:text-black font-medium transition-colors duration-300 cursor-pointer">
                Explore Our Collection
              </button>
              {/* <button className="px-8 py-4 border border-slate-900 text-slate-900 font-medium hover:bg-slate-50 transition-colors duration-300">
                Get a Free Quote
              </button> */}
            </div>
          </div>

          {/* Image/Visual Component */}
          <div className="w-full lg:w-2/5 relative">
            <div 
              ref={imageRef}
              className="mx-auto relative max-[350px]:w-65  max-[350px]:h-65 w-75 h-75 min-[450px]:w-85 min-[450px]:h-85 sm:w-100 sm:h-100 2xl:w-120 2xl:h-120 lg:aspect-[1/1] bg-stone-300 overflow-hidden shadow-2xl"
            >
              <img 
                src={textdet2_converted} 
                alt="Modern Craftsmanship Kitchen"
                className="w-full h-full object-cover"
              />
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-(--tertiary-color-dark) text-white p-8 hidden md:block">
                <p className="text-2xl font-serif italic">100%</p>
                <p className="text-xs uppercase tracking-widest">In-House Production</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Textdet;