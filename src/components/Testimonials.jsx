import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const testimonials = [
  {
    name: "Anjali Sharma",
    location: "Vaishali Nagar",
    text: "The factory-direct pricing saved us nearly 30% compared to high-end showrooms, without compromising on the flawless finish. Highly recommended!"
  },
  {
    name: "Vikram Singh",
    location: "Malviya Nagar",
    text: "Aashiana's 16-day installation promise was real. Clean, professional, and the HDMR quality is perfect for our heavy-use kitchen."
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-stone-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-center text-(--primary-color) font-bold uppercase tracking-widest text-sm mb-4">Real Stories</h2>
        <h3 className="text-center text-4xl font-serif text-slate-900 mb-16 font-light italic">"From our factory to your family."</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <div key={i} className="p-10 bg-white shadow-sm border border-slate-100 rounded-2xl relative">
              <span className="absolute top-6 left-6 text-6xl text-(--tertiary-color) font-serif leading-none">“</span>
              <p className="relative z-10 text-slate-600 italic mb-6 leading-relaxed">
                {t.text}
              </p>
              <div>
                <p className="font-bold text-slate-900">{t.name}</p>
                <p className="text-xs text-slate-400 uppercase tracking-widest">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;