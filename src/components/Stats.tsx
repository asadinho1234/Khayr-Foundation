/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Users, Heart, Gift, Globe } from 'lucide-react';
import { motion } from 'motion/react';

export default function Stats() {
  const statsList = [
    {
      icon: Users,
      value: '10,000+',
      label: 'Lives Impacted',
      desc: 'Benefitting from food, health, & learning'
    },
    {
      icon: Heart,
      value: '250+',
      label: 'Volunteers',
      desc: 'Dedicated hearts on the ground'
    },
    {
      icon: Gift,
      value: '20+',
      label: 'Projects',
      desc: 'Completed and ongoing campaigns'
    },
    {
      icon: Globe,
      value: '15+',
      label: 'Communities Served',
      desc: 'Cities & rural villages across Pakistan'
    }
  ];

  return (
    <section id="impact" className="relative bg-[#033428] text-white py-12 md:py-16 overflow-hidden">
      {/* Decorative leaf motifs */}
      <div className="absolute top-0 right-0 w-32 h-32 opacity-10 pointer-events-none select-none">
        <svg viewBox="0 0 100 100" fill="currentColor">
          <path d="M10 80 Q 50 80, 80 10 T 10 80" />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 w-32 h-32 opacity-10 pointer-events-none select-none transform rotate-180">
        <svg viewBox="0 0 100 100" fill="currentColor">
          <path d="M10 80 Q 50 80, 80 10 T 10 80" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {statsList.map((st, idx) => {
            const Icon = st.icon;
            return (
              <motion.div
                key={st.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-center text-center p-4 bg-emerald-950/40 rounded-2xl border border-emerald-800/20 hover:border-emerald-700/50 transition-all hover:translate-y-[-2px] group"
              >
                <div className="p-3 bg-emerald-900/40 rounded-xl group-hover:bg-[#d97706]/20 transition-all text-[#d97706]">
                  <Icon className="w-6 h-6 animate-pulse" />
                </div>
                
                <span className="text-3xl md:text-4xl font-extrabold text-white mt-4 tracking-tight">
                  {st.value}
                </span>
                
                <h4 className="font-bold text-stone-200 mt-1.5 text-sm sm:text-base">
                  {st.label}
                </h4>
                
                <p className="text-[11px] text-stone-300 font-medium leading-normal mt-1 max-w-[160px]">
                  {st.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
