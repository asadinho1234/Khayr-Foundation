/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, PenTool, CheckCircle, Heart, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Testimonial } from '../types';

interface TestimonialsProps {
  testimonials: Testimonial[];
  onAddTestimonial: (test: Testimonial) => void;
}

export default function Testimonials({ testimonials, onAddTestimonial }: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Custom Story State
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [quote, setQuote] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleSubmitStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !city || !quote) return;

    const newTest: Testimonial = {
      id: Math.random().toString(),
      name,
      location: `${city}, Pakistan`,
      quote,
      image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop', // default user avatar
      isUserAdded: true
    };

    onAddTestimonial(newTest);
    setIsSuccess(true);
    
    setTimeout(() => {
      setIsSuccess(false);
      setShowAddForm(false);
      setName('');
      setCity('');
      setQuote('');
      // focus on the newest added testimonial at the end of array
      setActiveIndex(testimonials.length); // which will be the new item!
    }, 1200);
  };

  return (
    <section id="impact-stories" className="py-16 md:py-24 bg-stone-50 relative overflow-hidden">
      {/* Curved background shape */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85rem] h-[85rem] rounded-full border border-stone-200/40 pointer-events-none -z-5" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="text-[#d97706] tracking-widest font-extrabold uppercase text-xs">Impact Stories</span>
          <h2 className="text-3xl md:text-4.5xl font-black text-[#033428] tracking-tight">
            Voices of <span className="text-[#d97706]">Change</span>
          </h2>
          
          <div className="flex items-center justify-center space-x-2 pt-1">
            <div className="w-10 h-[1.5px] bg-[#d97706]/40" />
            <Heart className="w-3.5 h-3.5 text-[#d97706] fill-[#d97706]/45" />
            <div className="w-10 h-[1.5px] bg-[#d97706]/40" />
          </div>
        </div>

        {/* Carousel Container */}
        <div className="max-w-4xl mx-auto relative px-8 flex justify-center items-center gap-4">
          
          {/* Left Arrow */}
          <button
            onClick={handlePrev}
            className="absolute left-[-15px] sm:left-0 z-10 p-2.5 bg-white border border-stone-250 hover:bg-stone-50 rounded-full shadow-md text-stone-600 transition-all focus:outline-none"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Slider card viewport */}
          <div className="w-full min-h-[260px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, scale: 0.97, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.97, x: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-white border border-stone-200 rounded-3xl p-6 md:p-10 shadow-md max-w-2xl w-full flex flex-col md:flex-row items-center gap-6 md:gap-8 relative text-left"
              >
                {/* Large speech bubble quotation decoration */}
                <div className="absolute top-4 right-6 text-stone-100 font-extrabold pointer-events-none">
                  <Quote className="w-16 h-16 transform scale-[-1] text-[#033428]/5 stroke-[3px]" />
                </div>

                {/* Patient / Beneficiary Avatar */}
                <div className="relative shrink-0 w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-emerald-50 shadow-md">
                  <img 
                    src={testimonials[activeIndex]?.image} 
                    alt={testimonials[activeIndex]?.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Speech content */}
                <div className="flex-1 space-y-4">
                  <p className="text-stone-600 text-sm md:text-base font-semibold leading-relaxed relative italic">
                    "{testimonials[activeIndex]?.quote}"
                  </p>
                  <div>
                    <h4 className="font-extrabold text-[#033428] text-base md:text-lg">
                      {testimonials[activeIndex]?.name}
                    </h4>
                    <span className="text-[11px] sm:text-xs text-[#d97706] font-bold tracking-wider uppercase block">
                      {testimonials[activeIndex]?.location}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Arrow */}
          <button
            onClick={handleNext}
            className="absolute right-[-15px] sm:right-0 z-10 p-2.5 bg-white border border-stone-250 hover:bg-stone-50 rounded-full shadow-md text-stone-600 transition-all focus:outline-none"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Bullet Paginations */}
        <div className="flex justify-center items-center space-x-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === index ? 'w-6 bg-[#033428]' : 'w-2.5 bg-stone-300 hover:bg-stone-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Custom Story Adder Option */}
        <div className="text-center mt-12 sm:mt-16">
          {!showAddForm ? (
            <button
              onClick={() => setShowAddForm(true)}
              className="inline-flex bg-white hover:bg-stone-50 border border-stone-300 text-stone-700 text-xs md:text-sm font-bold py-3 px-6 rounded-xl items-center space-x-2 transition-all shadow-xs"
              id="write-impact-story-btn"
            >
              <PenTool className="w-4 h-4 text-[#d97706]" />
              <span>Have You Benefitted? Share Your Story</span>
            </button>
          ) : (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 max-w-xl mx-auto shadow-lg text-left relative mt-6"
            >
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="absolute top-4 right-4 p-1 rounded-full text-stone-400 hover:text-stone-600 transition-colors"
                title="Cancel"
              >
                <ChevronLeft className="w-5 h-5 inline mr-1" /> Close Form
              </button>

              <h4 className="font-extrabold text-[#033428] text-lg mb-1">Write your prayer or story</h4>
              <p className="text-xs text-stone-500 mb-6">Your real thoughts encourage our volunteers and global donors immensely.</p>

              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <form onSubmit={handleSubmitStory} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">Your Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g., Salman Malik"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-[#034a38] outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">Your City / District *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g., Peshawar"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-[#034a38] outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">Your Message / Experience *</label>
                      <textarea
                        required
                        placeholder="Write dynamic message (e.g., how the medical/school clinic served you...)"
                        value={quote}
                        onChange={(e) => setQuote(e.target.value)}
                        rows={3}
                        className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-[#034a38] outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={!name || !city || !quote}
                      className="bg-[#033428] hover:bg-[#02241b] text-white py-2.5 px-6 rounded-xl text-xs font-bold w-full transition-colors"
                    >
                      Publish Story On Landing Page
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-6 space-y-3">
                    <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto animate-bounce" />
                    <h5 className="font-bold text-neutral-800 text-lg">Story Published!</h5>
                    <p className="text-xs text-stone-500">Your voice was live appended to the slider above. Thank you!</p>
                  </div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
