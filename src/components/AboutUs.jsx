import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import aashianaAbout_converted from '../assets/Images/aashianaAbout_converted.webp'
import island14_converted from '../assets/Images/island14_converted.webp'
gsap.registerPlugin(ScrollTrigger);

const AboutUs = () => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Text Fade In
      gsap.from(".about-header", {
        opacity: 0,
        y: 60,
        duration: 1.2,
        ease: "power4.out"
      });

      // Image Reveal on Scroll
      gsap.from(imageRef.current, {
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top 80%",
        },
        scale: 1.2,
        opacity: 0,
        duration: 1.5,
        ease: "power2.out"
      });

      // Staggered Text Reveal
      gsap.from(".reveal-text", {
        scrollTrigger: {
          trigger: ".story-section",
          start: "top 70%",
        },
        y: 30,
        opacity: 0,
        stagger: 0.3,
        duration: 1,
        ease: "power3.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="overflow-hidden bg-white pt-20">
      {/* --- Section 1: Hero --- */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-slate-950 text-white px-6">
        <div className="absolute inset-0 opacity-40">
          <img 
            src={aashianaAbout_converted} 
            alt="Kitchen Craftsmanship" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 text-center max-w-4xl about-header">
          <h2 className="text-(--tertiary-color) font-bold uppercase tracking-[0.3em] text-sm mb-4">Our Heritage</h2>
          <h1 className="text-5xl md:text-7xl font-serif leading-tight">
            Precision. Trust. <br />
            <span className="italic font-light">14 Years Strong.</span>
          </h1>
        </div>
      </section>

      {/* --- Section 2: The Story --- */}
      <section className="py-24 px-6 lg:px-20 story-section">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div ref={imageRef} className="relative rounded-2xl overflow-hidden shadow-2xl group ">
            <img 
              src={island14_converted} 
              alt="Modular Kitchen Design" 
              className="w-full h-[300px] min-[400px]:h-[400px] sm:h-[500px] md:h-[600px] lg:h-[500px] object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute bottom-8 left-8 bg-white p-6 shadow-xl hidden md:block">
              <p className="text-3xl font-serif text-slate-900">5,000+</p>
              <p className="text-xs text-(--tertiary-color-dark) uppercase tracking-widest font-bold">Kitchens Delivered</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="reveal-text">
              <h3 className="text-3xl font-serif text-slate-900 mb-6">Blending Tradition with Innovation</h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                At <span className="text-slate-900 font-semibold underline decoration-(--tertiary-color-dark) decoration-2">Aashiana Interiors</span>, 
                we blend Jaipur’s trusted craftsmanship with modern modular expertise. With over 14 years of experience, we’ve built a deep network of builders and homeowners who rely on our factory-direct process.
              </p>
            </div>

            <div className="reveal-text space-y-6">
              <p className="text-slate-600 text-lg leading-relaxed">
                From measurement to manufacturing to installation, we handle everything — no middlemen, no delays, no surprises.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 text-center">
                <div className="p-4 border border-slate-100 rounded-lg bg-slate-50">
                  <p className="font-serif text-slate-900">Luxury</p>
                  <p className="text-[10px] uppercase text-slate-400 font-bold">Made Practical</p>
                </div>
                <div className="p-4 border border-slate-100 rounded-lg bg-slate-50">
                  <p className="font-serif text-slate-900">Quality</p>
                  <p className="text-[10px] uppercase text-slate-400 font-bold">Made Affordable</p>
                </div>
                <div className="p-4 border border-slate-100 rounded-lg bg-slate-50">
                  <p className="font-serif text-slate-900">Trust</p>
                  <p className="text-[10px] uppercase text-slate-400 font-bold">Made Visible</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* --- Section 3: Values Callout --- */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
            <blockquote className="text-2xl md:text-3xl font-serif italic text-slate-800 leading-snug">
              "We don't just assemble pieces; we create the heartbeat of your home. In Jaipur, trust is built through honesty, and that is exactly how we build our kitchens."
            </blockquote>
            <div className="mt-8 flex justify-center items-center gap-4">
                <div className="h-[1px] w-12 bg-(--tertiary-color-dark) "></div>
                <p className="uppercase tracking-widest text-sm font-bold text-slate-900">Aashiana Commitment</p>
                <div className="h-[1px] w-12 bg-(--tertiary-color-dark) "></div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;