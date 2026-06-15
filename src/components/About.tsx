/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldCheck, CalendarRange, Scale, ArrowRight, Heart, HeartHandshake, Eye, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import aboutImg from '../assets/images/khayr_about_1781506927261.jpg';

interface AboutProps {
  onLearnMoreClick: () => void;
  onDonateClick: () => void;
}

export default function About({ onLearnMoreClick, onDonateClick }: AboutProps) {
  const [showStoryModal, setShowStoryModal] = useState(false);

  const values = [
    {
      icon: ShieldCheck,
      title: 'Transparency',
      desc: 'We ensure complete transparency in all our activities and financial reporting.'
    },
    {
      icon: Eye,
      title: 'Accountability',
      desc: 'We are accountable to our donors, sponsors, and the communities we serve.'
    },
    {
      icon: HeartHandshake,
      title: 'Sustainability',
      desc: 'We focus on building long-term sustainable solutions for lasting positive impact.'
    }
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-white relative overflow-hidden">
      {/* Wave decorative lines */}
      <div className="absolute top-1/2 left-[-10%] w-[120%] h-[20rem] bg-[#033428]/2 -z-5 blur-3xl rounded-full transform -rotate-6 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column - Core Text & Values */}
        <div className="lg:col-span-6 space-y-6 md:space-y-8 text-left">
          <div className="space-y-4">
            <span className="text-[#d97706] tracking-widest font-extrabold uppercase text-xs block">About Us</span>
            <h2 className="text-3xl md:text-4.5xl font-black text-[#033428] leading-tight tracking-tight">
              Who <span className="text-[#d97706]">We</span> Are
            </h2>
            <div className="w-16 h-1.5 bg-[#d97706]/40 rounded-full" />
            <p className="text-stone-600 font-medium text-sm md:text-base leading-relaxed pt-2">
              KHAyr Foundation is a premier non-profit organization dedicated to serving humanity and uplifting marginalized communities across Pakistan. We believe in compassion, preserving human dignity, and fostering sustainable secular growth. Together, we can build a brighter tomorrow.
            </p>
          </div>

          {/* Values Row */}
          <div className="space-y-4">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="flex gap-4 group">
                  <div className="p-3 bg-[#033428]/5 rounded-xl text-[#033428] group-hover:bg-[#033428] group-hover:text-white transition-all shrink-0 h-fit">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm md:text-base group-hover:text-[#034a38] transition-colors">{v.title}</h4>
                    <p className="text-stone-500 text-xs font-semibold leading-relaxed mt-1">{v.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            <button
              onClick={() => setShowStoryModal(true)}
              className="bg-[#033428] hover:bg-[#02241b] text-white text-xs md:text-sm font-bold py-3 px-6 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center space-x-2 group shrink-0"
              id="about-learn-more-btn"
            >
              <span>Learn More About Us</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Right Column - Visual Graphic with Chalkboard Overlay */}
        <div className="lg:col-span-6 relative flex justify-center items-center">
          <div className="w-full max-w-md md:max-w-lg relative">
            {/* The primary portrait of the schoolgirl */}
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-[#d97706]/60 to-[#033428]/50 rounded-3xl blur-md opacity-25 -z-5" />
            
            <div className="aspect-[4/5] overflow-hidden rounded-2xl relative shadow-xl bg-stone-100">
              <img 
                src={aboutImg} 
                alt="Hope Changes Lives - smiling student" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transform hover:scale-101.5 transition-transform duration-770"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Quote Block overlay */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute bottom-6 left-[-15px] md:left-[-30px] bg-[#033428] text-white p-5 rounded-2xl shadow-xl w-60 md:w-64 text-left border-l-4 border-amber-500"
            >
              <p className="text-xs md:text-sm italic text-stone-100 font-medium">
                "Alone we can do so little; together we can do so much."
              </p>
              <span className="block text-[10px] md:text-xs text-[#d97706] font-bold mt-2">
                — Helen Keller
              </span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* About Us Deep Story Modal */}
      <AnimatePresence>
        {showStoryModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-2xl bg-stone-50 rounded-2xl shadow-xl overflow-hidden text-neutral-800 my-8"
            >
              {/* Header */}
              <div className="bg-[#033428] text-white px-6 py-4 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-[#d97706]" />
                  <span className="font-semibold text-lg">Our Story & Core Roots</span>
                </div>
                <button 
                  type="button"
                  onClick={() => setShowStoryModal(false)} 
                  className="p-1 hover:bg-white/10 rounded-full transition-colors text-white"
                  aria-label="Close"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* content */}
              <div className="p-6 md:p-8 space-y-5 max-h-[70vh] overflow-y-auto text-left">
                <div>
                  <h4 className="font-extrabold text-[#033428] text-lg">How We Started</h4>
                  <p className="text-xs md:text-sm text-stone-600 leading-relaxed mt-2">
                    Founded in late 2018 with a humble kitchen on the street, KHAyr Foundation emerged as a localized response to combat food insecurity during the chilly winters in northern regions. The vision was straight: offering hot meals with self-esteem and respect (Izzat). 
                    <br /><br />
                    Observing that malnutrition is tightly linked with a lack of primary education and clean water, we expanded our operations. Today, we stand as a registered certified charity running 4 core life-saving verticals: Food Security, Rural Schools, Mobile Medical Clinics, and Handpump water installations.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl">
                    <span className="text-xs uppercase tracking-wider text-[#033428] font-black block">Our Core Vision</span>
                    <p className="text-xs text-stone-600 mt-1">To construct a poverty-free, highly literate, physically resilient, and fully empowered society in Pakistan.</p>
                  </div>
                  <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl">
                    <span className="text-xs uppercase tracking-wider text-[#d97706] font-black block">Our Clean Promise</span>
                    <p className="text-xs text-stone-700 mt-1">100% of public donations directly impact the selected operations. Administrative expenses are fully sponsored by sponsors.</p>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    onClick={() => {
                      setShowStoryModal(false);
                      onDonateClick();
                    }}
                    className="flex-1 bg-[#033428] hover:bg-[#02241b] text-white py-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5"
                  >
                    <Heart className="w-4 h-4 fill-[#d97706] text-[#d97706]" />
                    <span>Support This Mission</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowStoryModal(false)}
                    className="flex-1 border border-stone-300 hover:bg-stone-100 text-stone-700 py-3 rounded-xl text-xs font-bold"
                  >
                    Close Story
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
