/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Soup, GraduationCap, HeartPulse, Handshake, ArrowRight, CheckCircle, Heart, Users, Calendar, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { programsData } from '../data';
import { Program } from '../types';

interface ProgramsProps {
  onDonateClick: (campaignId: string) => void;
  onVolunteerClick: () => void;
  filterQuery: string;
}

export default function Programs({ onDonateClick, onVolunteerClick, filterQuery }: ProgramsProps) {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Soup': return Soup;
      case 'GraduationCap': return GraduationCap;
      case 'HeartPulse': return HeartPulse;
      default: return Handshake;
    }
  };

  const filteredPrograms = programsData.filter(prog => 
    prog.title.toLowerCase().includes(filterQuery.toLowerCase()) ||
    prog.description.toLowerCase().includes(filterQuery.toLowerCase()) ||
    prog.longDescription.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <section id="what-we-do" className="py-16 md:py-24 bg-[#FAF9F5] relative overflow-hidden">
      {/* Decorative leaf motifs */}
      <div className="absolute top-10 right-[-5%] w-80 h-80 opacity-5 bg-radial from-[#d97706] to-transparent rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-[-5%] w-80 h-80 opacity-5 bg-radial from-emerald-800 to-transparent rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        {/* Header Block matching the screenshot */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="text-[#d97706] tracking-widest font-extrabold uppercase text-xs">What We Do</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#033428] tracking-tight">
            Creating <span className="text-[#d97706]">Lasting</span> Change
          </h2>
          
          <div className="flex items-center justify-center space-x-2 pt-1">
            <div className="w-10 h-[1.5px] bg-[#d97706]/40" />
            <Heart className="w-3.5 h-3.5 text-[#d97706] fill-[#d97706]/45" />
            <div className="w-10 h-[1.5px] bg-[#d97706]/40" />
          </div>

          <p className="text-stone-500 font-medium text-sm md:text-base leading-relaxed mt-3">
            We work in collaboration with communities to create sustainable solutions that address the root causes of poverty and inequality across Pakistan.
          </p>
        </div>

        {/* Programs Grid */}
        {filteredPrograms.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-stone-200">
            <Sparkles className="w-10 h-10 text-[#d97706] mx-auto opacity-40 mb-2" />
            <p className="text-stone-500 text-sm font-semibold">No programs matched your search query.</p>
            <button 
              type="button"
              onClick={() => onDonateClick('general')} 
              className="text-[#034a38] text-xs font-bold mt-2 hover:underline"
            >
              View assisted fund campaigns
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPrograms.map((prog, idx) => {
              const Icon = getIcon(prog.iconName);
              return (
                <motion.div
                  key={prog.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white rounded-2xl overflow-hidden border border-stone-200/60 hover:border-emerald-600/30 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col group h-full"
                >
                  {/* Card Image */}
                  <div className="aspect-[4/3] w-full overflow-hidden relative shrink-0">
                    <img 
                      src={prog.image} 
                      alt={prog.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <div className="absolute top-3 left-3 p-2 bg-[#FAF9F5] rounded-xl shadow-xs text-[#033428] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex-1 flex flex-col items-start text-left">
                    <h3 className="font-bold text-stone-900 group-hover:text-[#034a38] text-base md:text-lg transition-colors">
                      {prog.title}
                    </h3>
                    <p className="text-stone-500 text-xs leading-relaxed font-medium mt-1.5 flex-1">
                      {prog.description}
                    </p>
                    
                    <button
                      type="button"
                      onClick={() => setSelectedProgram(prog)}
                      className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#d97706] hover:text-[#b45309] mt-4 pt-2 border-t border-stone-100 w-full group/btn text-left"
                      id={`read-program-${prog.id}`}
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        <div className="text-center mt-12 sm:mt-16">
          <button
            onClick={() => onDonateClick('general')}
            className="inline-flex bg-[#033428] hover:bg-[#02241b] text-white text-xs md:text-sm font-bold py-3.5 px-8 rounded-xl items-center space-x-2 transition-all shadow-md group"
            id="explore-all-programs"
          >
            <span>Explore All Programs</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Program Details Modal (Iframe & responsive friendly) */}
      <AnimatePresence>
        {selectedProgram && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-xl bg-stone-50 rounded-2xl shadow-2xl overflow-hidden text-neutral-800"
            >
              {/* Header with image */}
              <div className="relative h-48 md:h-56">
                <img 
                  src={selectedProgram.image} 
                  alt={selectedProgram.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  className="absolute top-4 right-4 p-1.5 bg-black/40 hover:bg-black/60 rounded-full text-white transition-all outline-none"
                  id="close-program-modal"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-6 text-left">
                  <span className="text-[#d97706] text-[10px] tracking-widest font-extrabold uppercase block mb-1">PROGRAM DETAILS</span>
                  <h3 className="text-xl md:text-2xl font-extrabold text-white">{selectedProgram.title}</h3>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 md:p-8 space-y-5">
                <p className="text-xs md:text-sm text-stone-600 leading-relaxed font-semibold">
                  {selectedProgram.description}
                </p>

                <div className="border-t border-stone-200" />

                <div className="text-left space-y-1">
                  <h4 className="text-xs font-bold text-[#033428] uppercase tracking-wide">Methodology & Operations</h4>
                  <p className="text-xs text-stone-500 leading-relaxed">{selectedProgram.longDescription}</p>
                </div>

                <div className="bg-amber-50 rounded-xl p-4 flex items-start space-x-3 text-left">
                  <Sparkles className="w-5 h-5 text-[#d97706] shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <span className="font-extrabold text-[#d97706] block mb-0.5">Yearly Target Threshold</span>
                    <p className="text-amber-900 font-bold">{selectedProgram.impactGoal}</p>
                  </div>
                </div>

                {/* Grid controls */}
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => {
                      setSelectedProgram(null);
                      onDonateClick(selectedProgram.id);
                    }}
                    className="flex-1 bg-[#033428] hover:bg-[#02241b] text-white py-3 rounded-xl text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-xs transition-colors"
                  >
                    <Heart className="w-4 h-4 text-[#d97706] fill-[#d97706]" />
                    <span>Donate to Program</span>
                  </button>
                  <button
                    onClick={() => {
                      setSelectedProgram(null);
                      onVolunteerClick();
                    }}
                    className="flex-1 border border-stone-300 hover:bg-stone-100 text-stone-700 py-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all"
                  >
                    <Users className="w-4 h-4 text-[#034a38]" />
                    <span>Volunteer with Us</span>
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

interface XProps {
  className?: string;
}

function X({ className }: XProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
