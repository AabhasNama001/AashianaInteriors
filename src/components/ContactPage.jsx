import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import emailjs from '@emailjs/browser';
import toast, { Toaster } from 'react-hot-toast';

const ContactPage = () => {
  const formRef = useRef(null);
  const infoRef = useRef(null);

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
      // Slide in contact info from left
      gsap.from(".info-item", {
        x: -50,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out"
      });

      // Reveal form with a scale-up effect
      gsap.from(formRef.current, {
        scale: 0.95,
        opacity: 0,
        duration: 1.2,
        ease: "expo.out",
        delay: 0.3
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 pt-40 pb-20 px-6 lg:px-20">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left Side: Brand Info & Contact Details */}
          <div ref={infoRef} className="space-y-12 sm:flex sm:flex-col sm:items-center lg:items-start">
            <div>
              <h2 className="text-(--tertiary-color-dark) font-bold uppercase tracking-widest text-sm mb-4">Get in Touch</h2>
              <h1 className="text-5xl md:text-6xl lg:text-5xl xl:text-6xl font-serif text-slate-900 leading-tight">
                Let’s Design Your <br />
                <span className="italic text-(--primary-color) font-light">Dream Kitchen.</span>
              </h1>
              <p className="text-slate-600 mt-6 text-lg max-w-md leading-relaxed">
                Skip the showrooms and the markups. Talk directly to the makers
                and get a kitchen that fits your life and budget.
              </p>
            </div>

            <div className="space-y-8">
              <div className="info-item flex items-start gap-6">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-(--primary-color) flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 uppercase tracking-tighter text-sm">Our Factory & Studio</h4>
                  <p className="text-slate-600">Bhankrota, Jaipur, Rajasthan 302026</p>
                </div>
              </div>

              <div className="info-item flex items-start gap-6">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-(--primary-color) flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 uppercase tracking-tighter text-sm">Email Us</h4>
                  <p className="text-slate-600 text-lg">aashianainteriors01@gmail.com</p>
                </div>
              </div>

              <div className="info-item flex items-start gap-6">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-(--primary-color) flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 uppercase tracking-tighter text-sm">Call Us</h4>
                  <p className="text-slate-600 text-lg">+91 8003514845</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: The Form */}
          <div
            ref={formRef}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-100 relative"
          >
            <form className="space-y-6" onSubmit={sendEmailfnc}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase" for="user_name">Full Name</label>
                  <input type="text" placeholder="Hari" className="w-full px-0 py-3 bg-transparent border-b-2 border-slate-100 focus:border-(--tertiary-color-dark) outline-none transition-colors" name="user_name" required/>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase" for="user_phone_number">Phone Number</label>
                  <input type="tel" placeholder="+91 00000 00000" className="w-full px-0 py-3 bg-transparent border-b-2 border-slate-100 focus:border-(--tertiary-color-dark) outline-none transition-colors" name="user_phone_number" required />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase" for="user_email">Email</label>
                <input className="w-full px-0 py-3 bg-transparent border-b-2 border-slate-100 focus:border-(--tertiary-color-dark) outline-none transition-colors " type="email" name="user_email" placeholder='hari@gmail.com' required />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase" for="user_query">How can we help?</label>
                <textarea rows="4" placeholder="Tell us about your space..." className="w-full px-0 py-3 bg-transparent border-b-2 border-slate-100 focus:border-(--tertiary-color-dark) outline-none transition-colors resize-none" required name="user_query"></textarea>
              </div>

              <button className="w-full py-5 bg-slate-900 text-white font-bold uppercase tracking-widest text-sm hover:bg-(--tertiary-color-dark) transition-all duration-300 transform active:scale-95 shadow-lg">
                Send Inquiry
              </button>
            </form>

            <p className="text-center text-slate-400 text-xs mt-8">
              By clicking send, you agree to our terms of service and factory privacy policy.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;