/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, ArrowRight, Soup, GraduationCap, HeartPulse, Handshake } from 'lucide-react';
import { motion } from 'motion/react';
import heroImg from '../assets/images/somali_hero_children_1781507938976.jpg';

interface HeroProps {
  onDonateClick: () => void;
  onLearnMoreClick: () => void;
}

export default function Hero({ onDonateClick, onLearnMoreClick }: HeroProps) {
  const highlights = [
    {
      icon: Soup,
      title: 'Humanitarian Aid',
      desc: 'Providing immediate relief and support to those in need.'
    },
    {
      icon: GraduationCap,
      title: 'Education',
      desc: 'Promoting education and building a brighter tomorrow.'
    },
    {
      icon: HeartPulse,
      title: 'Healthcare',
      desc: 'Improving healthcare access and supporting well-being.'
    },
    {
      icon: Handshake,
      title: 'Community Empowerment',
      desc: 'Empowering communities for self-reliant future.'
    }
  ];

  return (
    <section id="home" className="relative bg-stone-50 overflow-hidden pt-6 pb-12 md:py-16">
      {/* Background organic golden curve block behind left column */}
      <div 
        className="absolute top-0 left-0 w-full lg:w-[60%] h-full bg-[#fefcf6] -z-10"
        style={{
          clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0 100%)'
        }}
      />
      
      {/* Dynamic light gold circles representing warmth and solar orbits */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-amber-200/15 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 left-[40%] w-80 h-80 bg-emerald-100/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column Text Content */}
        <div className="lg:col-span-6 space-y-6 md:space-y-8 text-left">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center space-x-2 bg-emerald-55/70 font-bold px-3 py-1 rounded-full text-xs text-[#034a38] uppercase tracking-wider">
              <span>Our Mission</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#033428] leading-[1.08] tracking-tight">
              TOGETHER <br />
              <span className="font-extrabold text-[#034a38]">WE CAN CREATE</span> <br />
              <span className="text-[#d97706] font-extrabold bg-clip-text">A BETTER TOMORROW</span>
            </h1>

            {/* Custom stylized orange leaf/heart ornament */}
            <div className="pt-1 flex items-center space-x-2">
              <div className="w-16 h-[2px] bg-[#d97706]/40" />
              <Heart className="w-4 h-4 text-[#d97706] fill-[#d97706]/60 animate-pulse" />
              <div className="w-16 h-[2px] bg-[#d97706]/40" />
            </div>

            <p className="text-stone-600 font-medium text-base sm:text-lg max-w-lg leading-relaxed pt-2">
              Empowering lives. Inspiring hope. Building a brighter future for all. Bringing sustainable relief across Somalia.
            </p>
          </motion.div>

          {/* Action buttons slider */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            <button
              onClick={onDonateClick}
              className="bg-[#033428] hover:bg-[#02241b] text-white font-bold py-3.5 px-7 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center space-x-2 group shrink-0"
              id="hero-donate-now"
            >
              <Heart className="w-4 h-4 text-[#d97706] fill-[#d97706] group-hover:scale-110 transition-transform" />
              <span>Donate Now</span>
            </button>

            <button
              onClick={onLearnMoreClick}
              className="bg-white border border-stone-300 hover:border-stone-400 text-stone-700 font-bold py-3.5 px-7 rounded-xl transition-all hover:bg-stone-50 flex items-center space-x-2 shrink-0"
              id="hero-learn-more"
            >
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4 text-stone-500" />
            </button>
          </motion.div>
        </div>

        {/* Right Column Image & Overlay banner */}
        <div className="lg:col-span-6 relative flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="w-full relative"
          >
            {/* The beautiful frame */}
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-[#d97706] to-[#033428] rounded-3xl blur-md opacity-30 -z-5" />
            
            <div className="aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10] overflow-hidden rounded-2xl relative shadow-xl bg-stone-100">
              <img 
                src={heroImg} 
                alt="Smiling schoolchildren in Somalia supported by KHAyr Foundation" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transform hover:scale-102 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>

            {/* Overlapping support card */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, type: 'spring', damping: 20 }}
              className="absolute -bottom-6 -right-2 md:right-6 bg-[#033428] border-l-4 border-[#d97706] text-white p-5 rounded-2xl shadow-xl w-64 md:w-72 text-left"
            >
              <h4 className="text-xs font-black uppercase text-[#d97706] tracking-widest mb-1">Make a Difference Today</h4>
              <p className="text-[11px] md:text-sm text-stone-200 leading-normal font-medium mb-3">
                Your small action can bring big change in someone's life. Join hands to feed & school orphans.
              </p>
              <button
                onClick={onDonateClick}
                className="bg-[#d97706] hover:bg-[#b45309] text-white text-xs font-bold py-2 px-4 rounded-lg w-full transition-all flex items-center justify-center space-x-1.5"
                id="hero-support-us"
              >
                <Heart className="w-3.5 h-3.5 fill-white" />
                <span>Support Us</span>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Highlights/Features row beneath hero context */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-16 md:pt-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex items-start space-x-4 p-5 bg-white rounded-2xl shadow-xs border border-stone-200/50 hover:shadow-md transition-all group"
              >
                <div className="p-3 rounded-xl bg-[#033428]/5 group-hover:bg-[#033428] text-[#033428] group-hover:text-white transition-all shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h4 className="font-bold text-stone-900 text-sm md:text-base group-hover:text-[#034a38] transition-colors">{item.title}</h4>
                  <p className="text-xs text-stone-500 font-medium leading-relaxed mt-1">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
