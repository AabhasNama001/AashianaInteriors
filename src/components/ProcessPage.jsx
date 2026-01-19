import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useNavigate } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { id: 1, title: "Contact Us", desc: "It all starts with a simple hello. Reach out and let us know you're ready." },
  { id: 2, title: "On-Site Measurement", desc: "Our experts visit your home to take precise millimeter-level measurements — no guesswork." },
  { id: 3, title: "You Dream, We Design", desc: "We imagine your kitchen with you — finishes, layouts, colors, all tailored to your lifestyle." },
  { id: 4, title: "Transparent Quotation", desc: "No hidden costs. No markups. Just an honest, factory-direct price." },
  { id: 5, title: "Confirmation & Planning", desc: "Once you approve, we finalize timelines, production specs, and delivery schedule." },
  { id: 6, title: "Factory Production", desc: "Your kitchen is crafted using precision  machines and seasoned materials, right here in Jaipur." },
  { id: 7, title: "Delivery & Installation", desc: "Delivered to your doorstep and installed by trained professionals — fast, clean, and guaranteed." },
];

const ProcessPage = () => {
  const containerRef = useRef(null);
  const lineRef = useRef(null);
  const navigate =useNavigate();
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the vertical line drawing down
      gsap.fromTo(lineRef.current, 
        { scaleY: 0 }, 
        { 
          scaleY: 1, 
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 20%",
            end: "bottom 80%",
            scrub: 1,
          }
        }
      );

      // Animate each step point and text
      steps.forEach((_, i) => {
        gsap.from(`.step-item-${i}`, {
          opacity: 0,
          x: i % 2 === 0 ? -50 : 50,
          duration: 1,
          scrollTrigger: {
            trigger: `.step-item-${i}`,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-stone-50 min-h-screen py-20 pt-40 overflow-x-hidden" ref={containerRef}>
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-(--primary-color) font-bold uppercase tracking-[0.2em] text-sm mb-4">The Journey</h2>
          <h1 className="text-4xl md:text-6xl font-serif text-slate-900 mb-6">Our Seamless 7-Step Process</h1>
          <p className="text-lg text-slate-600 italic">
            "From sketch to switch-on — every Aashiana Interiors is crafted with care, clarity, and commitment."
          </p>
        </div>

        <div className="relative">
          {/* Central Progress Line (Hidden on Mobile) */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-slate-200 hidden md:block">
            <div ref={lineRef} className="w-full h-full bg-(--primary-color) origin-top scale-y-0" />
          </div>

          <div className="space-y-16 md:space-y-24">
            {steps.map((step, index) => (
              <div key={step.id} className={`step-item-${index} flex flex-col md:flex-row items-center w-full`}>
                
                {/* Left Side (Even items get text, Odd items get empty on Desktop) */}
                <div className={`hidden md:block w-1/2 px-12 text-right ${index % 2 !== 0 ? 'invisible' : 'visible'}`}>
                  <h3 className="text-2xl font-serif text-slate-900 mb-3">{step.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{step.desc}</p>
                </div>

                {/* Center Circle */}
                <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-slate-900 text-white rounded-full font-bold border-4 border-white shadow-xl flex-shrink-0">
                  {step.id}
                </div>

                {/* Right Side (Odd items get text, Even items get empty on Desktop) */}
                <div className={`w-full md:w-1/2 px-6 md:px-12 text-center md:text-left mt-4 md:mt-0 ${index % 2 === 0 ? 'md:invisible' : 'visible'}`}>
                  <h3 className="text-2xl font-serif text-slate-900 mb-2 md:mb-3">
                    <span className="md:hidden">{step.id}. </span>{step.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">{step.desc}</p>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Closing Quote */}
        <div className="mt-32 text-center bg-slate-900 text-white p-6 sm:p-12 rounded-2xl shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 right-0 p-10 opacity-10">
                <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.154c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
            </div>
            <h2 className="text-xl md:text-3xl font-serif relative z-10 italic">
                Ready to start Step 1? Let’s build your dream kitchen together.
            </h2>
            <button onClick={()=>{navigate('/contact')}} className="py-3 px-3 mt-8 sm:px-10 sm:py-4 bg-(--tertiary-color-dark)  hover:bg-(--primary-color) transition-all rounded-full sm:font-bold uppercase sm:tracking-widest text-sm font-semibold cursor-pointer duration-150 ">
                Get Your Free Consultation
            </button>
        </div>
      </div>
    </div>
  );
};

export default ProcessPage;