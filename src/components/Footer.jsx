// import React from 'react';
// import { Link } from 'react-router-dom';
// import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube } from 'react-icons/fa';

// const Footer = () => {
//   const currentYear = new Date().getFullYear();

//   return (
//     <footer className="bg-slate-950 text-white pt-20 pb-10">
//       <div className="container mx-auto px-6 lg:px-12">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

//           {/* Column 1: Brand Pitch */}
//           <div className="space-y-6">
//             <Link to="/" className="text-2xl font-serif font-bold tracking-tighter">
//               AASHIANA<span className="text-amber-500 italic font-light ml-1">Kitchen</span>
//             </Link>
//             <p className="text-slate-400 text-sm leading-relaxed">
//               Precision-crafted, factory-direct modular kitchens in Jaipur. 
//               We eliminate middlemen to deliver luxury quality at honest prices. 
//               14 years of building the heart of your home.
//             </p>
//             <div className="flex gap-4">
//               <a href="#" className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 transition-all duration-300">
//                 <FaInstagram size={18} />
//               </a>
//               <a href="#" className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 transition-all duration-300">
//                 <FaWhatsapp size={18} />
//               </a>
//               <a href="#" className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 transition-all duration-300">
//                 <FaFacebookF size={18} />
//               </a>
//             </div>
//           </div>

//           {/* Column 2: Quick Links */}
//           <div>
//             <h4 className="text-lg font-serif mb-6 text-amber-500">Quick Navigation</h4>
//             <ul className="space-y-4 text-sm text-slate-400">
//               <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
//               <li><Link to="/explore" className="hover:text-white transition-colors">Explore Gallery</Link></li>
//               <li><Link to="/process" className="hover:text-white transition-colors">7-Step Process</Link></li>
//               <li><Link to="/materials" className="hover:text-white transition-colors">Materials & Craft</Link></li>
//               <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
//             </ul>
//           </div>

//           {/* Column 3: Kitchen Styles */}
//           <div>
//             <h4 className="text-lg font-serif mb-6 text-amber-500">Kitchen Styles</h4>
//             <ul className="space-y-4 text-sm text-slate-400">
//               <li><Link to="/explore?type=island" className="hover:text-white transition-colors">Island Kitchens</Link></li>
//               <li><Link to="/explore?type=u-shape" className="hover:text-white transition-colors">U-Shape Layouts</Link></li>
//               <li><Link to="/explore?type=l-shape" className="hover:text-white transition-colors">L-Shape Designs</Link></li>
//               <li><Link to="/explore?type=parallel" className="hover:text-white transition-colors">Parallel Kitchens</Link></li>
//               <li><Link to="/explore?type=g-shape" className="hover:text-white transition-colors">G-Shape Styles</Link></li>
//             </ul>
//           </div>

//           {/* Column 4: Factory Info */}
//           <div className="space-y-6">
//             <h4 className="text-lg font-serif mb-6 text-amber-500">Visit Our Factory</h4>
//             <div className="text-sm text-slate-400 space-y-4">
//               <p className="flex items-start gap-3">
//                 <span className="text-amber-500 font-bold">A:</span> 
//                 Industrial Area, Mansarovar, Jaipur, Rajasthan 302020
//               </p>
//               <p className="flex items-start gap-3">
//                 <span className="text-amber-500 font-bold">T:</span> 
//                 +91 98765 43210
//               </p>
//               <p className="flex items-start gap-3">
//                 <span className="text-amber-500 font-bold">E:</span> 
//                 info@aashianakitchen.com
//               </p>
//             </div>
//             <div className="pt-4">
//               <Link to="/contact" className="inline-block bg-amber-600 text-white px-6 py-3 rounded-sm text-xs uppercase tracking-widest font-bold hover:bg-amber-700 transition-all">
//                 Book a Factory Visit
//               </Link>
//             </div>
//           </div>

//         </div>

//         {/* Bottom Bar */}
//         <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] text-slate-500">
//           <p>© {currentYear} Aashiana Kitchens. All rights reserved.</p>
//           <div className="flex gap-8">
//             <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
//             <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
//             <a href="#" className="hover:text-white transition-colors">Sitemap</a>
//           </div>
//           <p>Handcrafted by <span className="text-slate-300">Aashiana Studio</span></p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          <div className="space-y-6">
            <Link to="/" className=" flex-shrink-0">
              <img src="/aashianaLogoLight2.png" alt="Aashiana Logo" className="object-contain w-22 h-22 lg:h-30 lg:w-30 " />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Precision-crafted, factory-direct modular kitchens in Jaipur.
              We eliminate middlemen to deliver luxury quality at honest prices.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/aashiana_interiors?utm_source=qr" className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-(--tertiary-color) hover:border-(--tertiary-color) transition-all duration-300 hover:text-black" target='_blank'>
                <FaInstagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-(--tertiary-color) hover:border-(--tertiary-color) transition-all duration-300 hover:text-black">
                <FaWhatsapp size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-(--tertiary-color) hover:border-(--tertiary-color) transition-all duration-300 hover:text-black">
                <FaFacebookF size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-serif mb-6 text-(--tertiary-color)">Quick Navigation</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/explore" className="hover:text-white transition-colors">Explore Gallery</Link></li>
              <li><Link to="/process" className="hover:text-white transition-colors">7-Step Process</Link></li>
              <li><Link to="/materials" className="hover:text-white transition-colors">Materials & Craft</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif mb-6 text-(--tertiary-color)">Kitchen Styles</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              {/* Paths updated to match the Gallery filter IDs exactly */}
              <li><Link to="/explore?type=island" className="hover:text-white transition-colors">Island Kitchens</Link></li>
              <li><Link to="/explore?type=U-shape" className="hover:text-white transition-colors">U-Shape Layouts</Link></li>
              <li><Link to="/explore?type=L-shape" className="hover:text-white transition-colors">L-Shape Designs</Link></li>
              <li><Link to="/explore?type=parallel" className="hover:text-white transition-colors">Parallel Kitchens</Link></li>
              <li><Link to="/explore?type=G-shape" className="hover:text-white transition-colors">G-Shape Styles</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-serif mb-6 text-(--tertiary-color)">Find Us</h4>
            <div className="text-sm text-slate-400 space-y-4">
              <p className="flex items-start gap-3">
                <span className="text-(--tertiary-color) font-bold">A:</span>
                Bhankrota, Jaipur
              </p>
              <p className="flex items-start gap-3">
                <span className="text-(--tertiary-color) font-bold">T:</span>
                +91 8003514845
              </p>
            </div>
            <div className="pt-4">
              <Link to="/contact" className="inline-block bg-(--tertiary-color-dark) text-white px-6 py-3 rounded-sm text-xs uppercase tracking-widest font-bold hover:bg-(--tertiary-color) hover:text-black transition-all">
                Let's Talk
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] text-slate-500">
          <p>© {currentYear} Aashiana Interiors.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
          <p>Handcrafted by <span className="text-slate-300">Aashiana Studio</span></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;