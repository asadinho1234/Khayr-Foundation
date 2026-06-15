/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Check, BellRing } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000); // fade out notice eventually
    }, 1200);
  };

  return (
    <section className="bg-[#033428] text-white py-12 border-b border-emerald-900/40 relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-[-10px] left-[-30px] w-48 h-48 bg-emerald-950/40 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-[-10px] right-[-30px] w-48 h-48 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-left">
          {/* Logo stamp text */}
          <div className="flex items-center space-x-4 max-w-lg">
            <div className="p-4 bg-white/5 rounded-full text-[#d97706] shrink-0 border border-white/10 relative">
              <Mail className="w-6 h-6 animate-pulse" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full" />
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-extrabold tracking-tight">Stay Updated</h3>
              <p className="text-stone-300 text-xs sm:text-sm font-medium leading-relaxed mt-1">
                Subscribe to our newsletter and stay informed about our latest activities, field operations, and verified impact stories across Pakistan.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="w-full lg:w-fit min-w-[300px] md:min-w-[400px]">
            <AnimatePresence mode="wait">
              {!subscribed ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row items-stretch bg-emerald-950/40 p-1.5 rounded-xl md:rounded-2xl border border-white/10 shadow-md"
                >
                  <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                  <input 
                    id="newsletter-email"
                    type="email" 
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-grow bg-transparent px-4 py-3 placeholder:text-stone-400 focus:outline-none text-xs md:text-sm text-stone-100 min-w-0"
                  />
                  <button 
                    type="submit"
                    disabled={submitting || !email}
                    className="bg-[#d97706] hover:bg-[#b45309] text-white font-bold text-xs md:text-sm py-3 px-6 rounded-lg md:rounded-xl leading-none transition-colors shrink-0 flex items-center justify-center space-x-1.5 disabled:opacity-50"
                  >
                    {submitting ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <span>Subscribe</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-emerald-900/40 border border-emerald-500/30 text-emerald-300 p-4 rounded-xl flex items-center space-x-3 text-xs md:text-sm font-semibold"
                >
                  <div className="p-1 bg-emerald-500 rounded-full text-white">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <span>Subscription Confirmed!</span>
                    <span className="block text-[11px] text-stone-300 font-medium mt-0.5">Welcome! You will receive field updates monthly.</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  );
}
