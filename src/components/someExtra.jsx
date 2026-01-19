import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  
  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Explore Kitchens', href: '#' },
    { name: 'Our Process', href: '#' },
    { name: 'Materials & Craft', href: '#' },
    { name: 'Our Story', href: '#' },
  ];

  useEffect(() => {
    if (isOpen) {
      gsap.to(menuRef.current, { x: 0, duration: 0.8, ease: "expo.out" });
    } else {
      gsap.to(menuRef.current, { x: "100%", duration: 0.6, ease: "expo.in" });
    }
  }, [isOpen]);

  return (
    <nav className="fixed w-full z-[100] px-4 sm:px-8 lg:px-12 py-5 flex justify-between items-center bg-white/20 backdrop-blur-lg border-b border-white/10">
      
      {/* Logo - Stays left */}
      <div className="text-white font-serif text-xl md:text-2xl tracking-tighter font-bold flex-shrink-0">
        KITCHEN<span className="text-gray-400 font-light italic ml-1">Studio</span>
      </div>

      {/* Desktop Links - Optimized for 768px to 1100px */}
      <div className="hidden lg:flex items-center lg:gap-6 xl:gap-10">
        <div className="flex lg:gap-4 xl:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-white text-[10px] xl:text-[11px] uppercase tracking-[0.15em] xl:tracking-[0.2em] font-medium hover:text-black/40 transition-colors whitespace-nowrap"
            >
              {link.name}
            </a>
          ))}
        </div>
        
        <a 
          href="#contact" 
          className="px-4 xl:px-6 py-2 border border-white/30 text-white text-[10px] xl:text-[11px] uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-500 whitespace-nowrap"
        >
          Contact Us
        </a>
      </div>

      {/* Mobile/Tablet Toggle Button - Now shows up to 1024px (lg) */}
      <div className="lg:hidden flex items-center z-[110] cursor-pointer">
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className=" text-3xl transition-transform active:scale-90"
        >
          {isOpen ? <HiX className='text-black'/> : <HiMenuAlt3 className='text-white'/>}
        </button>
      </div>

      {/* Full-Screen Mobile/Tablet Overlay */}
      <div 
        ref={menuRef}
        className="fixed top-0 right-0 h-screen w-full bg-white text-black flex flex-col items-center justify-center space-y-8 translate-x-full lg:hidden"
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setIsOpen(false)}
            className="text-xl md:text-2xl uppercase tracking-[0.3em] font-light hover:italic"
          >
            {link.name}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setIsOpen(false)}
          className="mt-4 px-10 py-3 bg-black text-white text-sm uppercase tracking-[0.3em] font-bold"
        >
          Contact Us
        </a>
      </div>
    </nav>
  );
};

export default Navbar;




// import React, { useState, useEffect, useRef } from 'react';
// import { gsap } from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';

// gsap.registerPlugin(ScrollTrigger);

// const kitchenImages = [
//   { id: 1, type: 'U-shape', src: 'https://images.unsplash.com/photo-1600585153490-76fb20a24192?q=80&w=2070&auto=format&fit=crop', alt: 'Modern U-shape Kitchen' },
//   { id: 2, type: 'L-shape', src: 'https://images.unsplash.com/photo-1596277051392-aa4d47458117?q=80&w=2070&auto=format&fit=crop', alt: 'Sleek L-shape Kitchen' },
//   { id: 3, type: 'straight', src: 'https://images.unsplash.com/photo-1616486392231-c42023b0a244?q=80&w=2070&auto=format&fit=crop', alt: 'Contemporary Straight Kitchen' },
//   { id: 4, type: 'island', src: 'https://images.unsplash.com/photo-1540321289139-44703a4b6099?q=80&w=2070&auto=format&fit=crop', alt: 'Kitchen with Central Island' },
//   { id: 5, type: 'parallel', src: 'https://images.unsplash.com/photo-1546587348-d12660c35474?q=80&w=2070&auto=format&fit=crop', alt: 'Efficient Parallel Kitchen' },
//   { id: 6, type: 'G-shape', src: 'https://images.unsplash.com/photo-1542475730-109002237024?q=80&w=2070&auto=format&fit=crop', alt: 'Spacious G-shape Kitchen' },
//   { id: 7, type: 'U-shape', src: 'https://images.unsplash.com/photo-1599818817366-068305f88998?q=80&w=2070&auto=format&fit=crop', alt: 'Elegant U-shape Kitchen' },
//   { id: 8, type: 'L-shape', src: 'https://images.unsplash.com/photo-1522814275994-3e9a56ac1527?q=80&w=2070&auto=format&fit=crop', alt: 'Minimalist L-shape Kitchen' },
//   { id: 9, type: 'island', src: 'https://images.unsplash.com/photo-1596277051392-aa4d47458117?q=80&w=2070&auto=format&fit=crop', alt: 'Bright Island Kitchen' }, // Example for another island
//   { id: 10, type: 'straight', src: 'https://images.unsplash.com/photo-1600585152202-b0622ad39ddf?q=80&w=2070&auto=format&fit=crop', alt: 'Simple Straight Kitchen' },
//   { id: 11, type: 'parallel', src: 'https://images.unsplash.com/photo-1565576189973-c1c4f5a3e1c6?q=80&w=2070&auto=format&fit=crop', alt: 'Gallery Parallel Kitchen' },
//   { id: 12, type: 'G-shape', src: 'https://images.unsplash.com/photo-1555572979-24285b06603b?q=80&w=2070&auto=format&fit=crop', alt: 'Modern G-shape Kitchen' },
// ];

// const Gallery = () => {
//   const [activeFilter, setActiveFilter] = useState('all');
//   const galleryRef = useRef(null);
//   const imageRefs = useRef([]);

//   const filters = ['all', 'U-shape', 'L-shape', 'straight', 'island', 'parallel', 'G-shape'];

//   const filteredImages = activeFilter === 'all'
//     ? kitchenImages
//     : kitchenImages.filter(kitchen => kitchen.type === activeFilter);

//   useEffect(() => {
//     // Initial fade-in animation for images
//     gsap.from(imageRefs.current, {
//       opacity: 0,
//       y: 50,
//       stagger: 0.1,
//       duration: 0.8,
//       ease: "power3.out",
//       scrollTrigger: {
//         trigger: galleryRef.current,
//         start: "top 80%",
//         toggleActions: "play none none none",
//       }
//     });
//   }, []); // Run once on component mount for initial load

//   useEffect(() => {
//     // Animation for filtering
//     if (activeFilter) {
//       gsap.fromTo(
//         imageRefs.current,
//         { opacity: 0, scale: 0.95 },
//         { opacity: 1, scale: 1, duration: 0.5, stagger: 0.05, ease: "power2.out" }
//       );
//     }
//   }, [activeFilter, filteredImages]); // Rerun when filter changes or images update

//   const handleFilterClick = (filter) => {
//     setActiveFilter(filter);
//   };

//   return (
//     <section className="py-20 bg-slate-50 overflow-hidden">
//       <div className="container mx-auto px-6 lg:px-12">
//         <h2 className="text-4xl md:text-5xl font-serif text-slate-900 text-center mb-6">
//           Our Kitchen Gallery
//         </h2>
//         <p className="text-lg text-slate-600 text-center max-w-3xl mx-auto mb-12">
//           Explore a diverse range of kitchen designs, crafted with precision and tailored to every lifestyle. Find inspiration for your dream kitchen.
//         </p>

//         {/* Filter Buttons */}
//         {/* <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-16">
//           {filters.map((filter) => (
//             <button
//               key={filter}
//               onClick={() => handleFilterClick(filter)}
//               className={`
//                 px-6 py-2 rounded-full text-sm md:text-base font-medium transition-all duration-300
//                 ${activeFilter === filter
//                   ? 'bg-amber-700 text-white shadow-md'
//                   : 'bg-slate-200 text-slate-700 hover:bg-slate-300 hover:text-slate-900'
//                 }
//               `}
//             >
//               {filter.charAt(0).toUpperCase() + filter.slice(1).replace('-', ' ')}
//             </button>
//           ))}
//         </div> */}
//         <div className="mb-16">
//           {/* Horizontal Scroll Wrapper for Mobile */}
//           <div className="flex overflow-x-auto no-scrollbar pb-4 md:pb-0 md:flex-wrap md:justify-center gap-3 md:gap-4 snap-x">
//             {filters.map((filter) => (
//               <button
//                 key={filter}
//                 onClick={() => handleFilterClick(filter)}
//                 className={`
//           /* Prevent buttons from shrinking on mobile */
//           flex-shrink-0 snap-center
//           px-6 py-2 rounded-full text-sm md:text-base font-medium transition-all duration-300
//           ${activeFilter === filter
//                     ? 'bg-amber-700 text-white shadow-md'
//                     : 'bg-slate-200 text-slate-700 hover:bg-slate-300 hover:text-slate-900'
//                   }
//         `}
//               >
//                 {filter.charAt(0).toUpperCase() + filter.slice(1).replace('-', ' ')}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Image Grid */}
//         <div
//           ref={galleryRef}
//           className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
//         >
//           {filteredImages.length > 0 ? (
//             filteredImages.map((image, index) => (
//               <div
//                 key={image.id}
//                 ref={el => imageRefs.current[index] = el}
//                 className="group relative overflow-hidden rounded-lg shadow-xl cursor-pointer
//                            transform hover:scale-[1.02] transition-transform duration-300 ease-in-out"
//               >
//                 <img
//                   src={image.src}
//                   alt={image.alt}
//                   className="w-full h-72 object-cover object-center 
//                              group-hover:scale-110 transition-transform duration-500 ease-in-out"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
//                   <p className="text-white text-xl font-semibold opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-100">
//                     {image.type.charAt(0).toUpperCase() + image.type.slice(1).replace('-', ' ')} Kitchen
//                   </p>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <p className="col-span-full text-center text-slate-500 text-xl py-10">
//               No kitchens found for this type.
//             </p>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Gallery;












//with lazy loading

// import React, { useState, useEffect, useRef } from 'react';
// import { useLocation } from 'react-router-dom';
// import { gsap } from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { GShapeData, IslandData, LShapeData, UShapeData, ParallelData, StraightData } from './Data.js';

// gsap.registerPlugin(ScrollTrigger);

// // ... (keep your kitchenImages array as it is)

// const GalleryImage = ({ image, index, imageRefs }) => {
//   const [isLoaded, setIsLoaded] = useState(false);

//   return (
//     <div
//       ref={el => imageRefs.current[index] = el}
//       className="group relative overflow-hidden rounded-lg shadow-xl cursor-pointer
//                  aspect-[4/3] bg-slate-200 transform hover:scale-[1.02] 
//                  transition-transform duration-300 ease-in-out"
//     >
//       {/* Blur Placeholder */}
//       <div className={`absolute inset-0 bg-slate-300 animate-pulse transition-opacity duration-500 ${isLoaded ? 'opacity-0' : 'opacity-100'}`} />
      
//       <img
//         src={image.src}
//         alt={image.alt}
//         loading="lazy"
//         onLoad={() => {
//           setIsLoaded(true);
//           ScrollTrigger.refresh(); // Refresh GSAP positions as each image pops in
//         }}
//         className={`w-full h-full object-cover object-center transition-all duration-700 ease-in-out
//                    ${isLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-lg'}
//                    group-hover:scale-110`}
//       />
      
//       <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
//         <p className="text-white text-xl font-semibold opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-100">
//           {image.type.charAt(0).toUpperCase() + image.type.slice(1).replace('-', ' ')} Kitchen
//         </p>
//       </div>
//     </div>
//   );
// };

// const Gallery = () => {
//   const [activeFilter, setActiveFilter] = useState('all');
//   const location = useLocation();
//   const galleryRef = useRef(null);
//   const imageRefs = useRef([]);

//   const filters = ['all', 'U-shape', 'L-shape', 'straight', 'island', 'parallel', 'G-shape'];

//   useEffect(() => {
//     const params = new URLSearchParams(location.search);
//     const typeParam = params.get('type');

//     if (typeParam && filters.includes(typeParam)) {
//       setActiveFilter(typeParam);
//     } else {
//       setActiveFilter('all');
//     }
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   }, [location]);

//   const filteredImages = activeFilter === 'all'
//     ? kitchenImages
//     : kitchenImages.filter(kitchen => kitchen.type.toLowerCase() === activeFilter.toLowerCase());

//   useEffect(() => {
//     const anim = gsap.from(imageRefs.current, {
//       opacity: 0,
//       y: 30,
//       stagger: 0.1,
//       duration: 0.8,
//       ease: "power3.out",
//       scrollTrigger: {
//         trigger: galleryRef.current,
//         start: "top 85%",
//         toggleActions: "play none none none",
//       }
//     });

//     return () => {
//       anim.kill();
//       ScrollTrigger.getAll().forEach(t => t.kill());
//     };
//   }, [activeFilter]); // Re-run animation when filter changes

//   return (
//     <section className="pt-32 pb-20 bg-slate-50 overflow-hidden min-h-screen">
//       <div className="container mx-auto px-6 lg:px-12">
//         <h2 className="text-4xl md:text-5xl font-serif text-slate-900 text-center mb-6 capitalize">
//           {activeFilter === 'all' ? 'Our Kitchen Gallery' : `${activeFilter.replace('-', ' ')} Designs`}
//         </h2>

//         <div className="mb-16">
//           <div className="flex overflow-x-auto no-scrollbar pb-4 lg:pb-0 lg:flex-wrap lg:justify-center gap-3 md:gap-4 snap-x">
//             {filters.map((filter) => (
//               <button
//                 key={filter}
//                 onClick={() => setActiveFilter(filter)}
//                 className={`flex-shrink-0 snap-center px-6 py-2 rounded-full text-sm md:text-base font-medium transition-all duration-300
//                   ${activeFilter === filter
//                     ? 'bg-amber-700 text-white shadow-md'
//                     : 'bg-slate-200 text-slate-700 hover:bg-slate-300 hover:text-slate-900'
//                   }`}
//               >
//                 {filter.charAt(0).toUpperCase() + filter.slice(1).replace('-', ' ')}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div ref={galleryRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {filteredImages.map((image, index) => (
//             <GalleryImage 
//               key={image.id} 
//               image={image} 
//               index={index} 
//               imageRefs={imageRefs} 
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Gallery;