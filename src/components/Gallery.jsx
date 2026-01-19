import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom'; // 1. Import useLocation
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {GShapeData, IslandData, LShapeData, UShapeData,  ParallelData, StraightData} from './Data.js';

// gsap.registerPlugin(ScrollTrigger);

const kitchenImages = [
  { id: 1, type: 'U-shape', src: UShapeData[0], alt: 'Modern U-shape Kitchen' },
  { id: 2, type: 'U-shape', src: UShapeData[1], alt: 'Spacious U-shape Kitchen' },
  { id:3, type: 'U-shape', src: UShapeData[2], alt: 'Elegant U-shape Kitchen' },
  { id:4, type: 'U-shape', src: UShapeData[3], alt: 'Contemporary U-shape Kitchen' },
  { id:5, type: 'U-shape', src: UShapeData[4], alt: 'Cozy U-shape Kitchen' },
  { id:6, type: 'U-shape', src: UShapeData[5], alt: 'Stylish U-shape Kitchen' },
  { id:7, type: 'U-shape', src: UShapeData[6], alt: 'Functional U-shape Kitchen' },
  { id:8, type: 'U-shape', src: UShapeData[7], alt: 'Bright U-shape Kitchen' },
  { id:9, type: 'U-shape', src: UShapeData[8], alt: 'Minimalist U-shape Kitchen' },
  { id:10, type: 'U-shape', src: UShapeData[9], alt: 'Luxurious U-shape Kitchen' },
  { id:11, type: 'U-shape', src: UShapeData[10], alt: 'Chic U-shape Kitchen' },
  { id:12, type: 'U-shape', src: UShapeData[11], alt: 'Classic U-shape Kitchen' },
  { id:13, type: 'L-shape', src: LShapeData[0], alt: 'Modern L-shape Kitchen' },
  { id:14, type: 'L-shape', src: LShapeData[1], alt: 'Spacious L-shape Kitchen' },
  { id:15, type: 'L-shape', src: LShapeData[2], alt: 'Elegant L-shape Kitchen' },
  { id:16, type: 'L-shape', src: LShapeData[3], alt: 'Contemporary L-shape Kitchen' },
  { id:17, type: 'L-shape', src: LShapeData[4], alt: 'Cozy L-shape Kitchen' },
  { id:18, type: 'L-shape', src: LShapeData[5], alt: 'Stylish L-shape Kitchen' },
  { id:19, type: 'L-shape', src: LShapeData[6], alt: 'Functional L-shape Kitchen' },
  { id:20, type: 'L-shape', src: LShapeData[7], alt: 'Bright L-shape Kitchen' },
  { id:21, type: 'L-shape', src: LShapeData[8], alt: 'Minimalist L-shape Kitchen' },
  { id:22, type: 'L-shape', src: LShapeData[9], alt: 'Luxurious L-shape Kitchen' },
  { id:23, type: 'L-shape', src: LShapeData[10], alt: 'Chic L-shape Kitchen' },
  { id:24, type: 'L-shape', src: LShapeData[11], alt: 'Classic L-shape Kitchen' },
  { id:25, type: 'straight', src: StraightData[0], alt: 'Modern Straight Kitchen' },
  { id:26, type: 'straight', src: StraightData[1], alt: 'Spacious Straight Kitchen' },
  { id:27, type: 'straight', src: StraightData[2], alt: 'Elegant Straight Kitchen' },
  { id:28, type: 'straight', src: StraightData[3], alt: 'Contemporary Straight Kitchen' },
  { id:29, type: 'straight', src: StraightData[4], alt: 'Cozy Straight Kitchen' },
  { id:30, type: 'straight', src: StraightData[5], alt: 'Stylish Straight Kitchen' },
  { id:31, type: 'straight', src: StraightData[6], alt: 'Functional Straight Kitchen' },
  { id:32, type: 'straight', src: StraightData[7], alt: 'Bright Straight Kitchen' },
  { id:33, type: 'straight', src: StraightData[8], alt: 'Minimalist Straight Kitchen' },
  { id:34, type: 'straight', src: StraightData[9], alt: 'Luxurious Straight Kitchen' },
  { id:35, type: 'straight', src: StraightData[10], alt: 'Chic Straight Kitchen' },
  { id:36, type: 'straight', src: StraightData[11], alt: 'Classic Straight Kitchen' },
  { id:37, type: 'island', src: IslandData[0], alt: 'Modern Island Kitchen' },
  { id:38, type: 'island', src: IslandData[1], alt: 'Spacious Island Kitchen' },
  { id:39, type: 'island', src: IslandData[2], alt: 'Elegant Island Kitchen' },
  { id:40, type: 'island', src: IslandData[3], alt: 'Contemporary Island Kitchen' },
  { id:41, type: 'island', src: IslandData[4], alt: 'Cozy Island Kitchen' },
  { id:42, type: 'island', src: IslandData[5], alt: 'Stylish Island Kitchen' },
  { id:43, type: 'island', src: IslandData[6], alt: 'Functional Island Kitchen' },
  { id:44, type: 'island', src: IslandData[7], alt: 'Bright Island Kitchen' },
  { id:45, type: 'island', src: IslandData[8], alt: 'Minimalist Island Kitchen' },
  { id:46, type: 'island', src: IslandData[9], alt: 'Luxurious Island Kitchen' },
  { id:47, type: 'island', src: IslandData[10], alt: 'Chic Island Kitchen' },
  { id:48, type: 'island', src: IslandData[11], alt: 'Classic Island Kitchen' },
  { id:49, type: 'island', src: IslandData[12], alt: 'Contemporary Island Kitchen' },
  { id:50, type: 'island', src: IslandData[13], alt: 'Cozy Island Kitchen' },
  { id:51, type: 'island', src: IslandData[14], alt: 'Stylish Island Kitchen' },
  { id:52, type: 'island', src: IslandData[15], alt: 'Functional Island Kitchen' },
  { id:53, type: 'parallel', src: ParallelData[0], alt: 'Modern Parallel Kitchen' },
  { id:54, type: 'parallel', src: ParallelData[1], alt: 'Spacious Parallel Kitchen' },
  { id:55, type: 'parallel', src: ParallelData[2], alt: 'Elegant Parallel Kitchen' },
  { id:56, type: 'parallel', src: ParallelData[3], alt: 'Contemporary Parallel Kitchen' },
  { id:57, type: 'parallel', src: ParallelData[4], alt: 'Cozy Parallel Kitchen' },
  { id:58, type: 'G-shape', src: GShapeData[0], alt: 'Modern G-shape Kitchen' },
  { id:59, type: 'G-shape', src: GShapeData[1], alt: 'Spacious G-shape Kitchen' },
  { id:60, type: 'G-shape', src: GShapeData[2], alt: 'Elegant G-shape Kitchen' },
  { id:61, type: 'G-shape', src: GShapeData[3], alt: 'Contemporary G-shape Kitchen' },

];

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const location = useLocation(); // 2. Initialize location
  const galleryRef = useRef(null);
  const imageRefs = useRef([]);

  const filters = ['all', 'U-shape', 'L-shape', 'straight', 'island', 'parallel', 'G-shape'];

  // 3. New Effect: Sync URL parameter with activeFilter
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const typeParam = params.get('type'); // Looks for ?type=u-shape

    if (typeParam && filters.includes(typeParam)) {
      setActiveFilter(typeParam);
    } else {
      setActiveFilter('all');
    }

    // Smooth scroll to top when category changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]); // Triggers whenever the URL changes

  const filteredImages = activeFilter === 'all'
    ? kitchenImages
    : kitchenImages.filter(kitchen => kitchen.type.toLowerCase() === activeFilter.toLowerCase());

  // useEffect(() => {
  //   // Initial fade-in animation for images
  //   gsap.from(imageRefs.current, {
  //     opacity: 0,
  //     y: 50,
  //     stagger: 0.1,
  //     duration: 0.8,
  //     ease: "power3.out",
  //     scrollTrigger: {
  //       trigger: galleryRef.current,
  //       start: "top 80%",
  //       toggleActions: "play none none none",
  //     }
  //   });
  // }, []); // Run once on component mount for initial load

  useEffect(() => {
    // Animation for filtering
    if (activeFilter) {
      gsap.fromTo(
        imageRefs.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.5, stagger: 0.05, ease: "power2.out" }
      );
    }
  }, [activeFilter, filteredImages]); // Rerun when filter changes or images update

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
    // Optional: Update URL without refreshing if you want the URL to change when clicking buttons
    // window.history.pushState({}, '', filter === 'all' ? '/explore' : `/explore?type=${filter}`);
  };

  return (
    <section className="py-30 pt-40 bg-slate-50 overflow-hidden min-h-screen">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header Logic: Dynamic Title */}
        <h2 className="text-4xl md:text-5xl font-serif text-slate-900 text-center mb-6 capitalize">
          {activeFilter === 'all' ? 'Our Kitchen Gallery' : `${activeFilter.replace('-', ' ')} Designs`}
        </h2>

        {/* ... (rest of your JSX remains exactly as you had it) */}
        <div className="mb-16">
          <div className="flex overflow-x-auto no-scrollbar pb-4 lg:pb-0 lg:flex-wrap lg:justify-center gap-3 md:gap-4 snap-x">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => handleFilterClick(filter)}
                className={`
                  flex-shrink-0 snap-center px-6 py-2 rounded-full text-sm md:text-base font-medium transition-all duration-300 cursor-pointer
                  ${activeFilter === filter
                    ? 'bg-(--primary-color) text-white shadow-md'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300 hover:text-slate-900'
                  }
                `}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1).replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>

        <div ref={galleryRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* ... your filteredImages.map logic ... */}
          {filteredImages.length > 0 ? (
            filteredImages.map((image, index) => (
              <div
                key={image.id}
                ref={el => imageRefs.current[index] = el}
                className="group relative overflow-hidden rounded-lg shadow-xl cursor-pointer
                           transform hover:scale-[1.02] transition-transform duration-300 ease-in-out"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-72 object-cover object-center 
                             group-hover:scale-110 transition-transform duration-500 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <p className="text-white text-xl font-semibold opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-100">
                    {image.type.charAt(0).toUpperCase() + image.type.slice(1).replace('-', ' ')} Kitchen
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-slate-500 text-xl py-10">
              No kitchens found for this type.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Gallery;