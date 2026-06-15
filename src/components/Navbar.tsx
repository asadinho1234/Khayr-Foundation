/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Heart, Mail, Phone, Facebook, Instagram, Twitter, Youtube, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onDonateClick: () => void;
  onSearchChange: (search: string) => void;
  searchVal: string;
}

export default function Navbar({ onDonateClick, onSearchChange, searchVal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchBox, setShowSearchBox] = useState(false);

  const menuItems = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'What We Do', href: '#programs' },
    { label: 'Our Impact', href: '#impact' },
    { label: 'Get Involved', href: '#contact' },
    { label: 'News', href: '#news' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    window.location.hash = href;
  };

  return (
    <header className="w-full relative z-40 bg-white shadow-xs">
      {/* Top bar */}
      <div className="bg-[#033428] text-stone-100 text-[11px] sm:text-xs">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-2 flex flex-col md:flex-row justify-between items-center gap-1.5 md:gap-4 font-medium">
          <div className="flex items-center space-x-2">
            <span className="inline-block animate-pulse">💛</span>
            <span>Together we can create a better tomorrow</span>
          </div>
          
          <div className="flex items-center flex-wrap justify-center gap-x-4 gap-y-1">
            <a href="mailto:info@khayrfoundation.org" className="flex items-center space-x-1 hover:text-[#d97706] transition-colors">
              <Mail className="w-3.5 h-3.5 text-[#d97706]" />
              <span>info@khayrfoundation.org</span>
            </a>
            <a href="tel:+252619990639" className="flex items-center space-x-1 hover:text-[#d97706] transition-colors">
              <Phone className="w-3.5 h-3.5 text-[#d97706]" />
              <span>+252 61 9990639</span>
            </a>
            <div className="flex items-center space-x-2 border-l border-emerald-800/60 pl-3 ml-1">
              <a href="#" className="hover:text-[#d97706] transition-colors" title="Facebook"><Facebook className="w-3.5 h-3.5" /></a>
              <a href="#" className="hover:text-[#d97706] transition-colors" title="Instagram"><Instagram className="w-3.5 h-3.5" /></a>
              <a href="#" className="hover:text-[#d97706] transition-colors" title="Twitter"><Twitter className="w-3.5 h-3.5" /></a>
              <a href="#" className="hover:text-[#d97706] transition-colors" title="Youtube"><Youtube className="w-3.5 h-3.5" /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="max-w-7xl mx-auto px-4 md:px-6 py-3.5 flex items-center justify-between relative">
        {/* Logo */}
        <a href="#home" className="flex items-center space-x-3 group shrink-0">
          <div className="flex items-center justify-center relative">
            {/* Exact elegant custom wheat-K vector logo matching the provided design */}
            <svg 
              className="w-12 h-12 text-[#033428]" 
              viewBox="0 0 100 100" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Specialized left green leaf branch of K */}
              <path 
                d="M32 20 C24 45, 23 60, 26 80 C28 85, 34 83, 33 76 C31 66, 36 38, 38 25 C38 21, 34 19, 32 20Z" 
                fill="#034a38" 
              />
              {/* Upper golden/orange branch of K */}
              <path 
                d="M36 48 C41 43, 58 24, 63 19 C66 16, 68 21, 64 25 C58 31, 46 45, 41 51 C39 53, 35 51, 36 48Z" 
                fill="#d97706" 
                className="opacity-95"
              />
              {/* Lower green branch of K */}
              <path 
                d="M35 52 C42 58, 59 78, 64 84 C67 87, 70 82, 66 78 C59 69, 44 51, 38 47 C36 45, 33 48, 35 52Z" 
                fill="#034a38" 
              />
              
              {/* Wheat crop grain grains inside green leaf stem */}
              {/* Central golden stalk line */}
              <path d="M25 82 C28 64, 35 44, 57 26" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
              
              {/* Wheat seeds flanking the stalk */}
              <path d="M30 73 C27 71, 25 73, 27 76 C29 79, 32 77, 30 73Z" fill="#d97706" />
              <path d="M35 71 C37 69, 39 71, 37 74 C35 77, 32 75, 35 71Z" fill="#fafaf9" />
              <path d="M33 61 C30 59, 28 61, 30 64 C32 67, 35 65, 33 61Z" fill="#d97706" />
              <path d="M38 59 C40 57, 42 59, 40 62 C38 65, 35 63, 38 59Z" fill="#f59e0b" />
              <path d="M37 49 C34 47, 32 49, 34 52 C36 55, 39 53, 37 49Z" fill="#d97706" />
              <path d="M43 47 C45 45, 47 47, 45 50 C43 53, 40 51, 43 47Z" fill="#fafaf9" />
              <path d="M42 38 C39 36, 37 38, 39 41 C41 44, 44 42, 42 38Z" fill="#d97706" />
              <path d="M48 36 C50 34, 52 36, 50 39 C48 42, 45 40, 48 36Z" fill="#f59e0b" />
              <path d="M50 27 C48 25, 46 27, 48 30 C50 33, 53 31, 50 27Z" fill="#f59e0b" />
            </svg>
          </div>
          <div>
            <div className="flex items-baseline font-black leading-none tracking-tight">
              <span className="text-xl md:text-2xl text-[#033428] font-sans">KHAYR</span>
            </div>
            <span className="text-[9px] md:text-[10px] tracking-widest font-bold text-stone-500 uppercase block -mt-0.5">Foundation</span>
          </div>
        </a>

        {/* Desktop Menu links */}
        <div className="hidden lg:flex items-center space-x-6">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleScroll(e, item.href)}
              className="text-stone-700 hover:text-[#034a38] text-sm font-semibold tracking-wide transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#d97706] hover:after:w-full after:transition-all hover:after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right side CTA & Search */}
        <div className="flex items-center space-x-3">
          {/* Real-time search button */}
          <div className="relative">
            <button
              onClick={() => setShowSearchBox(!showSearchBox)}
              className="p-2 text-stone-600 hover:text-[#034a38] hover:bg-stone-100 rounded-full transition-all"
              title="Search App"
            >
              <Search className="w-5 h-5" />
            </button>
            
            <AnimatePresence>
              {showSearchBox && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-3 bg-white border border-stone-200 shadow-xl rounded-xl p-3 w-72 z-55"
                >
                  <label htmlFor="search-input" className="sr-only">Search</label>
                  <input
                    id="search-input"
                    type="text"
                    placeholder="Search programs, news or stories..."
                    value={searchVal}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full text-xs bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-[#034a38] text-neutral-800"
                  />
                  {searchVal && (
                    <div className="text-[10px] text-stone-500 mt-1.5 flex justify-between px-1">
                      <span>Filtering content...</span>
                      <button 
                        type="button"
                        onClick={() => onSearchChange('')} 
                        className="text-[#d97706] font-semibold hover:underline"
                      >
                        Clear
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={onDonateClick}
            className="hidden sm:flex bg-[#033428] hover:bg-[#02241b] text-white text-xs md:text-sm font-bold py-2.5 px-5 rounded-lg items-center space-x-2 transition-all shadow-xs group"
          >
            <Heart className="w-4 h-4 text-[#d97706] fill-[#d97706] group-hover:scale-110 transition-transform" />
            <span>Donate Now</span>
          </button>

          {/* Mobile hamburger menu */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-stone-700 hover:bg-stone-100 rounded-lg transition-all"
            title="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-stone-50 border-t border-stone-200 overflow-hidden relative z-30"
          >
            <div className="px-4 py-4 space-y-3 flex flex-col">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleScroll(e, item.href)}
                  className="text-stone-700 hover:text-[#034a38] font-bold text-sm py-2 px-3 hover:bg-[#034a38]/5 rounded-lg transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2 border-t border-stone-200 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onDonateClick();
                  }}
                  className="w-full bg-[#033428] hover:bg-[#02241b] text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center space-x-2"
                >
                  <Heart className="w-4 h-4 text-[#d97706] fill-[#d97706]" />
                  <span>Donate Now</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
