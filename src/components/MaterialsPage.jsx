import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import hdmr_converted from '../assets/Images/boards/hdmr_converted.webp'
import mdf_converted from '../assets/Images/boards/mdf_converted.webp'
import plywood_converted from '../assets/Images/boards/plywood_converted.webp'
import channels_converted from '../assets/Images/hardware/channels_converted.webp'
import handles_converted from '../assets/Images/hardware/handles_converted.webp'
import hinges_converted from '../assets/Images/hardware/hinges_converted.webp'
import wirebasket_converted from '../assets/Images/hardware/wirebasket_converted.webp'
gsap.registerPlugin(ScrollTrigger);

const materials = [
  {
    title: "HDMR",
    fullName: "High-Density Moisture-Resistant Board",
    tagline: "Strong, stable, and made for humid Indian kitchens.",
    points: ["Best for modular cabinet bodies", "Highly durable & water-resistant", "Smooth finish for laminates"],
    img: hdmr_converted,
    color: "bg-slate-100"
  },
  {
    title: "Plywood",
    fullName: "Plywood",
    tagline: "A classic choice — strong, seasoned, and widely trusted.",
    points: ["Made from layered wood veneers", "Excellent for longevity", "Superior load-bearing capacity"],
    img: plywood_converted,
    color: "bg-stone-100"
  },
  {
    title: "MDF",
    fullName: "Medium-Density Fiberboard",
    tagline: "Smooth, cost-effective, perfect for painted or designer surfaces.",
    points: ["Ideal for shutters and low-load applications", "Great with paint or acrylic finishes", "Budget Friendly"],
    img: mdf_converted,
    color: "bg-orange-50"
  }
];

// const finishes = [
//   { name: "Laminate", style: "Gloss / Matte", desc: "Tough on the outside, timeless in appearance.", features: ["Hundreds of textures", "Budget-friendly", "Durable"], img: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format&fit=crop" },
//   { name: "Acrylic", style: "High Gloss / Matte", desc: "Mirror-like smoothness that looks modern and luxe.", features: ["Premium showroom finish", "Soft-touch matte", "Ultra-reflective"], img: "https://images.unsplash.com/photo-1556911220-e152748a7338?q=80&w=2070&auto=format&fit=crop" },
//   { name: "Polyglass", style: "High Gloss Only", desc: "Glass-like shine with zero fragility.", features: ["European appearance", "Deep sheen", "Scratch resistant"], img: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=2070&auto=format&fit=crop" }
// ];
const hardware = [
  {
    name: "Soft-Close Channels",
    type: "channels / innotech",
    desc: "Precision drawer slides that glide effortlessly and close silently.",
    features: ["Heavy load capacity", "Zero-noise operation", "Full-extension access"],
    img: channels_converted
  },
  {
    name: "Designer Handles",
    type: "Edge Handle / G-Profile ",
    desc: "The jewelry of your kitchen, combining ergonomic grip with aesthetic flair.",
    features: ["Multiple finish options", "Ergonomic design"],
    img: handles_converted
  },
  {
    name: "Hinges",
    type: "Auto-Close / Soft-Touch",
    desc: "German-engineered hinges that prevent door slamming and ensure perfect alignment.",
    features: ["100,000+ cycle tested", "Clip-on mechanism", "Wide opening angles"],
    img: hinges_converted
  },
  {
    name: "Stainless Steel Wirebaskets",
    type: "Pull-out / Multi-tier",
    desc: "Smart storage solutions that keep your utensils organized and accessible.",
    features: ["High weight tolerance"],
    img: wirebasket_converted
  }
];

const MaterialsPage = () => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Horizontal reveal for section 1
      gsap.from(".material-card", {
        scrollTrigger: {
          trigger: ".material-grid",
          start: "top 80%",
        },
        y: 100,
        opacity: 0,
        stagger: 0.3,
        duration: 1.2,
        ease: "power4.out"
      });

      // Scale effect for finish cards
      gsap.from(".finish-card", {
        scrollTrigger: {
          trigger: ".finish-grid",
          start: "top 85%",
        },
        scale: 0.9,
        opacity: 0,
        stagger: 0.2,
        duration: 1
      });
    }, scrollRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={scrollRef} className="bg-white">
      {/* --- Section 1: Core Materials --- */}
      <section className="py-24 pt-40 px-6 lg:px-20 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            {/* <h2 className="text-amber-700 font-bold uppercase tracking-widest text-sm mb-2">Section 01</h2> */}
            <h1 className="text-4xl md:text-5xl font-serif text-slate-900">Core Materials We Use</h1>
            <p className="text-slate-500 mt-4 text-lg">The strong bodies behind your beautiful kitchen.</p>
          </div>

          <div className="material-grid grid grid-cols-1 xl:grid-cols-2 gap-12">
            {materials.map((m, i) => (
              <div key={i} className="material-card flex flex-col md:flex-row bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 border border-slate-100">
                <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
                  <img src={m.img} alt={m.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="md:w-1/2 p-8 flex flex-col justify-center">
                  <span className="text-xs font-bold text-(--tertiary-color-dark) uppercase mb-2">{m.title}</span>
                  <h3 className="text-2xl font-serif text-slate-900 mb-3">{m.fullName}</h3>
                  <p className="text-slate-600 text-sm italic mb-6">"{m.tagline}"</p>
                  <ul className="space-y-3">
                    {m.points.map((p, idx) => (
                      <li key={idx} className="flex items-start text-sm text-slate-700">
                        <span className="text-amber-500 mr-2">✔</span> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Section 2: hardware --- */}
      <section className="py-24 px-6 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">

          {/* Section Heading */}
          <div className="text-center mb-16 px-4">
            {/* <h2 className="text-amber-700 font-bold uppercase tracking-widest text-xs mb-3">Section 03</h2> */}
            <h1 className="text-3xl md:text-5xl font-serif text-slate-900 leading-tight">Precision Hardware</h1>
            <p className="text-slate-500 mt-4 text-base md:text-lg max-w-2xl mx-auto">
              The silent heroes of your kitchen—engineered for durability and effortless movement.
            </p>
          </div>

          {/* Hardware Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
            {hardware.map((item, i) => (
              <div
                key={i}
                className="group flex flex-col bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500"
              >
                {/* Image Area - Fixed Aspect Ratio */}
                <div className="relative h-64 md:h-72 overflow-hidden bg-slate-200">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter text-slate-900 shadow-sm">
                      {item.type}
                    </span>
                  </div>
                </div>

                {/* Content Area - Clean & Readable */}
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-serif text-slate-900 mb-2">
                    {item.name}
                  </h3>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-6">
                    {item.desc}
                  </p>

                  {/* Features Tags */}
                  <div className="mt-auto flex flex-wrap gap-2">
                    {item.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-1.5 px-3 py-1 bg-black/10 text-(--primary-color) rounded-md border border-amber-100/50"
                      >
                        <div className="w-1 h-1 rounded-full bg-(--tertiary-color-dark)" />
                        <span className="text-[10px] md:text-xs font-medium uppercase tracking-wide">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default MaterialsPage;




//  <div className="text-center mb-16">
//             {/* <h2 className="text-amber-700 font-bold uppercase tracking-widest text-sm mb-2">Section 02</h2> */}
//             <h1 className="text-4xl md:text-5xl font-serif text-slate-900">Finishes & Textures</h1>
//             <p className="text-slate-500 mt-4 text-lg">Where Design Meets Touch—Pick your reflection.</p>
//           </div>


{/* <section className="py-24 px-6 lg:px-20">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-amber-700 font-bold uppercase tracking-widest text-sm mb-2">Section 03</h2>
            <h1 className="text-4xl md:text-5xl font-serif text-slate-900">Precision Hardware</h1>
            <p className="text-slate-500 mt-4 text-lg">
              The silent heroes of your kitchen—engineered for durability and effortless movement.
            </p>
          </div>

          <div className="finish-grid grid grid-cols-1 md:grid-cols-2 gap-8">
            {hardware.map((f, i) => (
              <div key={i} className="finish-card group relative h-[300px] xl:h-[500px] rounded-3xl overflow-hidden shadow-lg cursor-pointer">
                <img src={f.img} alt={f.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-(--tertiary-color-dark)/50 via-(--tertiary-color-dark)/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h3 className="text-3xl font-serif text-slate-900 mb-1">{f.name}</h3>
                  <p className="text-slate-700 font-medium lg:mb-4">{f.type}</p>
                  <p className="text-slate-200 text-sm mb-6 lg:opacity-0 lg:group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    {f.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {f.features.map((feat, idx) => (
                      <span key={idx} className="px-3 py-1 bg-black/20 backdrop-blur-md rounded-full text-[10px] text-white uppercase tracking-wider">
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}