/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube, Heart, Sparkles, ShieldAlert } from 'lucide-react';

interface FooterProps {
  onDonateClick: () => void;
  onVolunteerClick: () => void;
}

export default function Footer({ onDonateClick, onVolunteerClick }: FooterProps) {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    window.location.hash = href;
  };

  return (
    <footer id="contact" className="bg-[#033428] text-stone-100 pt-16 pb-6 relative overflow-hidden">
      {/* Wave styling pattern overlay */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-5 bg-radial from-amber-500 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 md:gap-10 pb-12 border-b border-emerald-900/60">
        
        {/* Brand Details Block (4 Columns width) */}
        <div className="md:col-span-4 space-y-5 text-left">
          <a href="#home" onClick={(e) => handleScroll(e, '#home')} className="flex items-center space-x-3 group w-fit">
            <svg 
              className="w-10 h-10 text-[#d97706]" 
              viewBox="0 0 40 40" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                d="M10 20C10 11.5 14.5 7.5 20 5C19.5 8.5 17 12 17 17C17 21.5 19 25 21 28C22 29.5 23 31 23.5 33C21.5 34.5 19 35 16 35C12.5 35 10 28.5 10 20Z" 
                fill="#d97706" 
                className="opacity-95"
              />
              <path 
                d="M30 20C30 11.5 25.5 7.5 20 5C20.5 8.5 23 12 23 17C23 21.5 21 25 19 28C18 29.5 17 31 16.5 33C18.5 34.5 21 35 24 35C27.5 35 30 28.5 30 20Z" 
                fill="#FAF9F5" 
              />
              <circle cx="20" cy="21" r="3" fill="#033428" />
            </svg>
            <div>
              <div className="flex items-baseline font-black leading-none tracking-tight">
                <span className="text-xl md:text-2xl text-white font-sans">KHAYR</span>
              </div>
              <span className="text-[9px] md:text-[10px] tracking-widest font-bold text-stone-300 uppercase block -mt-0.5">Foundation</span>
            </div>
          </a>

          <p className="text-stone-300 font-medium text-xs leading-relaxed max-w-sm">
            Empowering lives. Inspiring hope. Building a brighter future for all. Registered charity supporting the needy, refugees, and orphans globally.
          </p>

          <div className="flex items-center space-x-3 pt-2">
            <a href="#" className="p-2 bg-emerald-950/40 hover:bg-[#d97706] rounded-full text-white hover:text-white transition-colors" title="Facebook">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 bg-emerald-950/40 hover:bg-[#d97706] rounded-full text-white hover:text-white transition-colors" title="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 bg-emerald-950/40 hover:bg-[#d97706] rounded-full text-white hover:text-white transition-colors" title="Twitter">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 bg-emerald-950/40 hover:bg-[#d97706] rounded-full text-white hover:text-white transition-colors" title="Youtube">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links (2 Cols width) */}
        <div className="md:col-span-2 space-y-4 text-left">
          <h4 className="font-extrabold text-sm text-[#d97706] tracking-wider uppercase">Quick Links</h4>
          <ul className="space-y-2.5 text-xs text-stone-300 font-medium">
            <li>
              <a href="#home" onClick={(e) => handleScroll(e, '#home')} className="hover:text-white transition-all hover:pl-1">Home</a>
            </li>
            <li>
              <a href="#about" onClick={(e) => handleScroll(e, '#about')} className="hover:text-white transition-all hover:pl-1">About Us</a>
            </li>
            <li>
              <a href="#programs" onClick={(e) => handleScroll(e, '#programs')} className="hover:text-white transition-all hover:pl-1">What We Do</a>
            </li>
            <li>
              <a href="#impact" onClick={(e) => handleScroll(e, '#impact')} className="hover:text-white transition-all hover:pl-1">Our Impact</a>
            </li>
            <li>
              <a href="#news" onClick={(e) => handleScroll(e, '#news')} className="hover:text-white transition-all hover:pl-1">News</a>
            </li>
            <li>
              <a href="#contact" onClick={(e) => handleScroll(e, '#contact')} className="hover:text-white transition-all hover:pl-1">Contact</a>
            </li>
          </ul>
        </div>

        {/* Column 3: Our Programs (2 Cols width) */}
        <div className="md:col-span-2 space-y-4 text-left">
          <h4 className="font-extrabold text-sm text-[#d97706] tracking-wider uppercase">Our Programs</h4>
          <ul className="space-y-2.5 text-xs text-stone-300 font-medium">
            <li>
              <a href="#programs" onClick={(e) => handleScroll(e, '#programs')} className="hover:text-white transition-colors">Food Distribution</a>
            </li>
            <li>
              <a href="#programs" onClick={(e) => handleScroll(e, '#programs')} className="hover:text-white transition-colors">Education Support</a>
            </li>
            <li>
              <a href="#programs" onClick={(e) => handleScroll(e, '#programs')} className="hover:text-white transition-colors">Healthcare Services</a>
            </li>
            <li>
              <a href="#programs" onClick={(e) => handleScroll(e, '#programs')} className="hover:text-white transition-colors">Community Programs</a>
            </li>
            <li>
              <a href="#programs" onClick={(e) => handleScroll(e, '#programs')} className="hover:text-white transition-colors">Emergency Relief</a>
            </li>
          </ul>
        </div>

        {/* Column 4: Get Involved (2 Cols width) */}
        <div className="md:col-span-2 space-y-4 text-left">
          <h4 className="font-extrabold text-sm text-[#d97706] tracking-wider uppercase">Get Involved</h4>
          <ul className="space-y-2.5 text-xs text-stone-300 font-medium font-bold">
            <li>
              <button onClick={onVolunteerClick} className="hover:text-white transition-colors text-left font-semibold">Become a Volunteer</button>
            </li>
            <li>
              <button onClick={onDonateClick} className="hover:text-[#d97706] transition-colors text-left font-semibold">Donate Now</button>
            </li>
            <li>
              <button onClick={onDonateClick} className="hover:text-white transition-colors text-left font-semibold">Fundraise</button>
            </li>
            <li>
              <button onClick={onVolunteerClick} className="hover:text-white transition-colors text-left font-semibold">Partner With Us</button>
            </li>
          </ul>
        </div>

        {/* Column 5: Contact Us/Details (2 Cols width) */}
        <div className="md:col-span-2 space-y-4 text-left">
          <h4 className="font-extrabold text-sm text-[#d97706] tracking-wider uppercase">Contact Us</h4>
          <ul className="space-y-3.5 text-xs text-stone-300 font-medium">
            <li className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 mt-0.5 text-[#d97706] shrink-0" />
              <span>KM4 Intersection, Wadada Makka Al-Mukarama, Mogadishu, Somalia</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#d97706] shrink-0" />
              <a href="tel:+252619990639" className="hover:text-white">+252 61 999 0639</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#d97706] shrink-0" />
              <a href="mailto:info@khayrfoundation.org" className="hover:text-white block truncate">info@khayrfoundation.org</a>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Legal bar */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-stone-400 font-medium">
        <span>© {new Date().getFullYear()} Khayr Foundation. All Rights Reserved.</span>
        <div className="flex items-center space-x-4">
          <a href="#privacy" onClick={(e) => handleScroll(e, '#privacy')} className="hover:text-white transition-colors">Privacy Policy</a>
          <span>|</span>
          <a href="#terms" onClick={(e) => handleScroll(e, '#terms')} className="hover:text-white transition-colors">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
}
