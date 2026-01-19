// import React, { useEffect, useRef } from 'react';
// import { gsap } from 'gsap';

// const Hero = () => {
//   const heroRef = useRef(null);
//   const titleRef = useRef(null);

//   useEffect(() => {
//     const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

//     // Animate the background image scaling down to 1 (looks like it's coming at you)
//     tl.fromTo(".hero-bg", 
//       { scale: 1.2, opacity: 0 }, 
//       { scale: 1, opacity: 1, duration: 2 }
//     )
//     // Animate text reveal
//     .fromTo(titleRef.current, 
//       { y: 50, opacity: 0 }, 
//       { y: 0, opacity: 1, duration: 1 }, 
//       "-=1" // Starts 1 second early
//     );
//   }, []);

//   return (
//     <section ref={heroRef} className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
//       {/* Background Image */}
//       <div className="hero-bg absolute inset-0 z-0">
//         <img 
//           src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80" 
//           alt="Modern Kitchen" 
//           className="w-full h-full object-cover opacity-60"
//         />
//       </div>

//       {/* Content */}
//       <div className="relative z-10 text-center text-white px-4">
//         <h1 ref={titleRef} className="text-5xl md:text-8xl font-light tracking-tight">
//           CRAFTING <span className="italic font-serif">Culinary</span> SPACES
//         </h1>
//         <p className="mt-6 text-lg md:text-xl font-light text-gray-300 max-w-2xl mx-auto uppercase tracking-widest">
//           Premium Modular Kitchens & Bespoke Design
//         </p>
//         <button className="mt-10 px-8 py-3 border border-white hover:bg-white hover:text-black transition-all duration-300 uppercase text-sm tracking-widest">
//           Explore Designs
//         </button>
//       </div>
//     </section>
//   );
// };

// export default Hero;


import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import heroAashianaVideoMp4 from '../assets/videos/interiorDesignVideo.mp4'
import heroAashianaVideoWebm from '../assets/videos/interiorDesignVideo.webm'
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const navigate = useNavigate();
  useEffect(() => {
    // Check if the user prefers reduced motion (improves performance for some)
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out', duration: 1 } });

      tl.fromTo(videoRef.current, { opacity: 0 }, { opacity: 1, duration: 1.5 })
        .fromTo('.hero-text', 
          { y: 30, opacity: 0 }, 
          { y: 0, opacity: 1, stagger: 0.15 }, 
          "-=1"
        )
        .fromTo('.hero-btn', 
          { y: 20, opacity: 0 }, 
          { y: 0, opacity: 1 }, 
          "-=0.5"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-neutral-900"
    >
      {/* Background Video - Optimized with object-cover and will-change */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute z-0 w-full h-full object-cover will-change-transform"
        style={{ opacity: 0 }} // Starts hidden for GSAP to fade in
      >
        <source src={heroAashianaVideoWebm}type="video/webm" />
        <source src={heroAashianaVideoMp4} type="video/mp4" />
      </video>

      {/* Overlay: Using a CSS gradient is smoother than backdrop-blur for performance */}
      <div className="absolute z-10 w-full h-full bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-6 text-center text-white pt-20">
        <h1 className="hero-text text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
          Crafting the <span className="text-(--tertiary-color)">Heart</span> of Your Home
        </h1>
        <p className="hero-text text-lg md:text-2xl mb-8 max-w-2xl mx-auto text-gray-100 font-light">
          Complete Modular Kitchen Solutions. We Design, We Build, You Celebrate.
        </p>
        <div className="hero-btn flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={()=>{navigate('/contact')}} className="px-10 py-4 bg-(--tertiary-color) hover:bg-(--tertiary-color-dark) text-black hover:text-white rounded-lg font-semibold transition-all duration-125 shadow-xl cursor-pointer">
            Free Consultation
          </button>
          <button onClick={()=>{navigate('/explore')}} className="px-10 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 rounded-lg font-semibold transition-all duration-125 cursor-pointer">
            Explore Portfolio
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;