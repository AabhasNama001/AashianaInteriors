import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import emailjs from '@emailjs/browser';
import toast, { Toaster } from 'react-hot-toast';

gsap.registerPlugin(ScrollTrigger);

const FinalCTA = () => {
  const sectionRef = useRef(null);

    const sendEmailfnc = (e) => {
    e.preventDefault();

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // Show a loading toast while the mail is being sent
    const loadingToast = toast.loading('Sending your inquiry...');

    emailjs.sendForm(serviceId, templateId, e.target, publicKey)
      .then((result) => {
        // 1. SUCCESS: Update toast to success
        toast.success('Inquiry sent! We will call you soon.', {
          id: loadingToast,
        });

        // 2. RESET: Clear the form fields
        e.target.reset();
      })
      .catch((error) => {
        // 3. ERROR: Update toast to error
        toast.error('Failed to send. Please try again.', {
          id: loadingToast,
        });
        console.error('EmailJS Error:', error);
      });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cta-content", {
        scrollTrigger: {
          trigger: ".cta-section",
          start: "top 70%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="cta-section py-20 bg-slate-900 overflow-hidden relative">
        <Toaster position="top-center" reverseOrder={false} />
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-amber-600/5 skew-x-12 translate-x-1/4" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          
          {/* Left Side: Emotional Hook */}
          <div className="lg:w-1/2 p-10 md:p-16 bg-slate-50 flex flex-col justify-center">
            <h2 className="text-(--primary-color) font-bold uppercase tracking-widest text-sm mb-4">Ready to Begin?</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-slate-900 leading-tight mb-6">
              Your Dream Kitchen is Just a <span className="italic">Factory Visit</span> Away.
            </h3>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Skip the expensive showrooms. Experience the precision and the honesty of factory-direct pricing in person at our Jaipur studio.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-slate-800 font-medium">
                <span className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-sm">✓</span>
                Free On-Site Measurement
              </div>
              <div className="flex items-center gap-4 text-slate-800 font-medium">
                <span className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-sm">✓</span>
                Expert 3D Design Consultation
              </div>
              <div className="flex items-center gap-4 text-slate-800 font-medium">
                <span className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-sm">✓</span>
                Zero-Markup Factory Quote
              </div>
            </div>
          </div>

          {/* Right Side: Quick Lead Form */}
          <div className="lg:w-1/2 p-10 md:p-16 bg-white">
            <form className="space-y-6" onSubmit={sendEmailfnc}>
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400" for="user_name">Full Name</label>
                <input type="text" className="w-full border-b border-slate-200 py-3 outline-none focus:border-amber-600 transition-colors" placeholder="e.g. Rajesh Kumar" required  name="user_name" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400" for="user_phone_number">Mobile Number</label>
                <input type="tel" className="w-full border-b border-slate-200 py-3 outline-none focus:border-amber-600 transition-colors" placeholder="+91" required name="user_phone_number"/>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400" for="user_query">Query</label>
                <input type="text" className="w-full border-b border-slate-200 py-3 outline-none focus:border-amber-600 transition-colors" placeholder="Write your query" required  name="user_query"/>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400" for="user_email">Email</label>
                <input type="email" className="w-full border-b border-slate-200 py-3 outline-none focus:border-amber-600 transition-colors" placeholder="e.g. rajesh@gmail.com" required name="user_email"/>
              </div>
              <button className="w-full  py-5 rounded-xl font-bold uppercase tracking-[0.2em] text-xs bg-(--tertiary-color-dark) text-white  transition-all duration-500 shadow-xl shadow-slate-200 transform active:scale-95 cursor-pointer">
                Book Free Consultation
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FinalCTA;