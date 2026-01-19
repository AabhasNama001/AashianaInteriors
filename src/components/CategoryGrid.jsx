// import React, { useEffect, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { gsap } from 'gsap';

// const categories = [
//   { id: 'u-shape', title: 'U-Shape Kitchens', count: '1,200+ Projects', img: '/ushaped/ushape1.png' },
//   { id: 'island', title: 'Island Kitchens', count: '850+ Projects', img: '/island/island1.png' },
//   { id: 'l-shape', title: 'L-Shape Kitchens', count: '900+ Projects', img: '/Lshaped/Lshape1.png' },
//   { id: 'parallel', title: 'Parallel Kitchens', count: '400+ Projects', img: '/parallel/parallel1.png' },
// ];

// const CategoryGrid = () => {
//   const navigate = useNavigate();
//   const sectionRef = useRef(null);

//   useEffect(() => {
//     gsap.from(".cat-card", {
//       opacity: 0,
//       y: 30,
//       stagger: 0.15,
//       duration: 1,
//       ease: "power4.out"
//     });
//   }, []);

//   return (
//     <section ref={sectionRef} className="py-24 bg-white">
//       <div className="container mx-auto px-6">
//         <div className="flex flex-col md:flex-row justify-between items-start mb-12">
//           <div>
//             <h2 className="text-sm uppercase tracking-widest text-amber-600 font-bold mb-2">Explore Styles</h2>
//             <h3 className="text-4xl md:text-5xl font-serif text-slate-900">Browse by Layout</h3>
//           </div>
//           <button 
//             onClick={() => navigate('/gallery')}
//             className="mt-6 md:mt-0 text-slate-900 font-semibold border-b-2 border-amber-600 pb-1 hover:text-amber-700 transition-colors"
//           >
//             View Full Gallery
//           </button>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
//           {categories.map((cat) => (
//             <div 
//               key={cat.id}
//               onClick={() => navigate(`/gallery?type=${cat.id}`)}
//               className="cat-card group relative h-[240px] min-[500px]:h-[320px] overflow-hidden rounded-xl cursor-pointer bg-slate-200"
//             >
//               {/* Background Image */}
//               <img 
//                 src={cat.img} 
//                 alt={cat.title}
//                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//               />
              
//               {/* Overlay */}
//               <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />

//               {/* Content */}
//               <div className="absolute bottom-0 left-0 p-4  xl:p-8 w-full">
//                 <p className="text-amber-400 text-xs uppercase tracking-widest mb-1 xl:mb-2">{cat.count}</p>
//                 <h4 className="text-white text-2xl font-serif mb-2 xl:mb-4">{cat.title}</h4>
//                 <div className="w-10 h-1 bg-amber-600 transition-all duration-300 group-hover:w-full" />
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CategoryGrid;



import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import Lshape10_converted from '../assets/Images/Lshape/Lshape10_converted.webp'
import island15_converted from '../assets/Images/island/island15_converted.webp'
import parallel3_converted from '../assets/Images/parallel/parallel3_converted.webp'
import ushape4_converted from '../assets/Images/ushape/ushape4_converted.webp'
const categories = [
  // IDs changed to match the filters in Gallery.js exactly
  { id: 'U-shape', title: 'U-Shape Kitchens', count: '1,200+ Projects', img: ushape4_converted },
  { id: 'island', title: 'Island Kitchens', count: '850+ Projects', img: island15_converted },
  { id: 'L-shape', title: 'L-Shape Kitchens', count: '900+ Projects', img: Lshape10_converted },
  { id: 'parallel', title: 'Parallel Kitchens', count: '400+ Projects', img: parallel3_converted },
];

const CategoryGrid = () => {
  const navigate = useNavigate();
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cat-card", {
        opacity: 0,
        y: 30,
        stagger: 0.15,
        duration: 1,
        ease: "power4.out"
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start mb-12">
          <div>
            <h2 className="text-sm uppercase tracking-widest text-(--primary-color) font-bold mb-2 font-sans">Explore Styles</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-slate-900">Browse by Layout</h3>
          </div>
          <button 
            onClick={() => navigate('/explore')} // Changed from /gallery to /explore to match your Mainroutes
            className="mt-6 md:mt-0 text-slate-900 font-semibold border-b-2 border-(--primary-color) pb-1 hover:text-(--primary-color) transition-colors uppercase text-xs tracking-widest cursor-pointer"
          >
            View Full Gallery
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div 
              key={cat.id}
              onClick={() => navigate(`/explore?type=${cat.id}`)} // Changed from /gallery to /explore
              className="cat-card group relative h-[240px] min-[500px]:h-[320px] overflow-hidden rounded-xl cursor-pointer bg-slate-200"
            >
              <img 
                src={cat.img} 
                alt={cat.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
               <div className='w-full h-full group-hover:bg-black/40 absolute inset-0 transition-all duration-500'></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4 xl:p-8 w-full">
                <p className="text-(--tertiary-color) text-xs uppercase tracking-widest mb-1 xl:mb-2 font-bold">{cat.count}</p>
                <h4 className="text-white text-2xl font-serif mb-2 xl:mb-4">{cat.title}</h4>
                <div className="w-10 h-1 bg-(--tertiary-color) transition-all duration-300 group-hover:w-full" />
              </div>
             
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;