// File: Footer.tsx
// Purpose: Site footer with grouped links and brand mark.
import { Link } from "react-router-dom";
import { BRAND, NAV_LINKS } from "@/utils/constants";
import { Instagram, Twitter, Facebook } from "lucide-react";

export const Footer = () => (
   <footer className="bg-white text-black -mt-16 md:-mt-24 pt-32 md:pt-40 pb-8 relative z-20 [mask-image:linear-gradient(to_bottom,transparent_0%,transparent_20%,black_80%)]">
      <div className="container-page">
         <div className="flex flex-col md:flex-row justify-between items-start gap-12 border-b border-gray-200 pb-16">
            <div className="w-full">
               <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
                  {/* <div className="flex items-center gap-2">
                     <span
                        className="text-2xl font-bold text-black tracking-tight"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                     >
                        नमा कृत्यम्
                     </span>
                  </div>
                  <div className="flex gap-4">
                     <a href="#" className="text-black hover:text-gray-600 transition-colors"><Instagram className="w-5 h-5" /></a>
                     <a href="#" className="text-black hover:text-gray-600 transition-colors"><Twitter className="w-5 h-5" /></a>
                     <a href="#" className="text-black hover:text-gray-600 transition-colors"><Facebook className="w-5 h-5" /></a>
                  </div> */}
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
                  <div className="lg:col-span-4 pr-0 lg:pr-8">
                     <span
                        className="text-2xl font-bold text-black tracking-tight"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                     >
                        नमा कृत्यम्
                     </span>
                     <p className="mt-4 text-sm text-gray-500 max-w-sm leading-relaxed font-medium">
                        A specialized software development lab focused on building secure systems with deep AI integration and advanced cybersecurity practices.
                     </p>
                  </div>

                  <div className="lg:col-span-8 grid grid-cols-3 gap-4 md:gap-12">
                     <div>
                        <h3 className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6 md:mb-8 whitespace-nowrap">Navigate</h3>
                        <ul className="space-y-3 md:space-y-4 text-[11px] md:text-sm text-gray-700 font-medium">
                           <li><Link to="/services" className="hover:text-black transition-colors">Service</Link></li>
                           <li><Link to="/products" className="hover:text-black transition-colors">Products</Link></li>
                           <li><Link to="/research" className="hover:text-black transition-colors">Research</Link></li>
                        </ul>
                     </div>
                     <div>
                        <h3 className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6 md:mb-8 whitespace-nowrap">Resources</h3>
                        <ul className="space-y-3 md:space-y-4 text-[11px] md:text-sm text-gray-700 font-medium">
                           <li><Link to="/about" className="hover:text-black transition-colors">About</Link></li>
                           <li><Link to="/blog" className="hover:text-black transition-colors">Blog</Link></li>
                           <li><Link to="/contact" className="hover:text-black transition-colors">Contact</Link></li>
                        </ul>
                     </div>
                     <div>
                        <h3 className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-6 md:mb-8 whitespace-nowrap">Legal</h3>
                        <ul className="space-y-3 md:space-y-4 text-[11px] md:text-sm text-gray-700 font-medium">
                           <li><Link to="/privacy" className="hover:text-black transition-colors whitespace-nowrap">Privacy</Link></li>
                           <li><Link to="/refund" className="hover:text-black transition-colors whitespace-nowrap">Refund</Link></li>
                           <li><Link to="/terms" className="hover:text-black transition-colors whitespace-nowrap">Terms</Link></li>
                        </ul>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         <div className="pt-2 mt-2 border- border-gray-100 text-xs md:text-sm text-gray-400 font-medium text-center">
            <p>© {new Date().getFullYear()} NAMA Krityam</p>
         </div>
      </div>
   </footer>
);
