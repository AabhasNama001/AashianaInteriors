import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom'; // Added Link and useLocation
import { gsap } from 'gsap';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const location = useLocation(); // Used to track current page
  
  // Updated hrefs to match your Mainroutes.js paths
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Explore Kitchens', href: '/explore' },
    { name: 'Our Process', href: '/process' },
    { name: 'Materials & Craft', href: '/materials' },
    { name: 'Our Story', href: '/about' },
  ];

  useEffect(() => {
    if (isOpen) {
      gsap.to(menuRef.current, { x: 0, duration: 0.8, ease: "expo.out" });
    } else {
      gsap.to(menuRef.current, { x: "100%", duration: 0.6, ease: "expo.in" });
    }
  }, [isOpen]);

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
    window.scrollTo(0, 0); // Ensures page starts at top on new route
  }, [location]);

  return (
    <nav className="fixed w-full z-[100] py-2 px-4 sm:px-8 lg:px-12 lg:py-0 flex justify-between items-center bg-white/80 backdrop-blur-lg border-b border-white/10">
      
      {/* Updated Logo to Link to Home */}
      <Link to="/" className=" flex-shrink-0">
        <img src="/ashianaTransparentLogo2.png" alt="Aashiana Logo" className="object-contain w-22 h-22 lg:h-30 lg:w-30 " />
      </Link>

      {/* Desktop Links */}
      <div className="hidden lg:flex items-center lg:gap-6 xl:gap-10">
        <div className="flex lg:gap-4 xl:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={`text-[10px] lg:text-[11px] xl:text-[12px] 2xl:text-[14px] uppercase tracking-[0.15em] xl:tracking-[0.2em] font-semibold transition-colors whitespace-nowrap
                ${location.pathname === link.href ? 'text-(--primary-color)' : 'text-black hover:text-(--secondary-color)'}`}
            >
              {link.name}
            </Link>
          ))}
        </div>
        
        <Link 
          to="/contact" 
          className="px-4 xl:px-6 py-2  text-white bg-(--secondary-color) text-[10px] xl:text-[11px] uppercase tracking-[0.2em] hover:bg-(--primary-color) hover:text-(--tertiary-color) transition-all duration-500 whitespace-nowrap hover:scale-98 "
        >
          Contact Us
        </Link>
      </div>

      {/* Mobile/Tablet Toggle Button */}
      <div className="lg:hidden flex items-center z-[110] cursor-pointer">
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="text-3xl transition-transform active:scale-90"
        >
          {isOpen ? <HiX className='text-(--secondary-color)'/> : <HiMenuAlt3 className='text-(--secondary-color)'/>}
        </button>
      </div>

      {/* Full-Screen Mobile/Tablet Overlay */}
      <div 
        ref={menuRef}
        className="fixed top-0 right-0 h-screen w-full bg-white text-(--secondary-color) flex flex-col items-center justify-center space-y-8 translate-x-full lg:hidden"
      >
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.href}
            className={`text-xl md:text-2xl uppercase tracking-[0.3em] font-light hover:italic
              ${location.pathname === link.href ? 'text-amber-700 font-bold' : 'text-black'}`}
          >
            {link.name}
          </Link>
        ))}
        <Link
          to="/contact"
          className="mt-4 px-10 py-3 text-white bg-(--secondary-color) text-sm uppercase tracking-[0.3em] font-bold"
        >
          Contact Us
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;