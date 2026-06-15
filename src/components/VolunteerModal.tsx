/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Heart, ShieldCheck, User, Users, CheckCircle, Smartphone, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { VolunteerRecord } from '../types';

interface VolunteerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddVolunteer: (volunteer: VolunteerRecord) => void;
}

export default function VolunteerModal({ isOpen, onClose, onAddVolunteer }: VolunteerModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [program, setProgram] = useState('education');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const record: VolunteerRecord = {
        id: Math.random().toString(),
        name,
        email,
        phone,
        program: program === 'education' ? 'Education Support' : program === 'food' ? 'Food Relief' : program === 'healthcare' ? 'Health Camps' : 'Community Service',
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
      };

      onAddVolunteer(record);
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setProgram('education');
    setNotes('');
    setIsSuccess(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="relative w-full max-w-lg bg-stone-50 rounded-2xl shadow-2xl overflow-hidden text-neutral-800 my-8"
        id="volunteer-modal"
      >
        {/* Header */}
        <div className="bg-[#033428] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-[#d97706]" />
            <span className="font-semibold text-lg">Join As KHAyr Volunteer</span>
          </div>
          <button 
            type="button"
            onClick={() => {
              onClose();
              resetForm();
            }} 
            className="p-1 hover:bg-white/10 rounded-full transition-colors text-white"
            id="close-volunteer-modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 md:p-8">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.form
                key="volunteer-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <div className="text-center pb-2">
                  <span className="text-xs uppercase tracking-widest text-[#d97706] font-extrabold">Become a Catalyst</span>
                  <h3 className="font-bold text-xl text-[#033428] mt-1">Serve Humanity with Us</h3>
                  <p className="text-xs text-stone-500 max-w-xs mx-auto mt-1">No matter your skillset or hours, your dedication can inspire hope in remote areas.</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Full Name *</label>
                    <div className="relative">
                      <input 
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Haris Khan"
                        className="w-full bg-white border border-stone-300 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-[#034a38] focus:border-transparent outline-none transition-all"
                      />
                      <User className="w-4 h-4 text-stone-400 absolute left-3.5 inset-y-0 my-auto" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Email Address *</label>
                    <div className="relative">
                      <input 
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g., haris@example.com"
                        className="w-full bg-white border border-stone-300 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-[#034a38] focus:border-transparent outline-none transition-all"
                      />
                      <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 inset-y-0 my-auto" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">WhatsApp / Mobile *</label>
                    <div className="relative">
                      <input 
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g., +92 321 9876543"
                        className="w-full bg-white border border-stone-300 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-[#034a38] focus:border-transparent outline-none transition-all"
                      />
                      <Smartphone className="w-4 h-4 text-stone-400 absolute left-3.5 inset-y-0 my-auto" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Primary Interest Area *</label>
                    <select 
                      value={program}
                      onChange={(e) => setProgram(e.target.value)}
                      className="w-full bg-white border border-stone-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#034a38] focus:border-transparent outline-none transition-all font-medium text-stone-700"
                    >
                      <option value="education">Education (Teaching support, tutoring, libraries)</option>
                      <option value="food">Food Relief (Ration boxpacking, delivery, distribution camps)</option>
                      <option value="healthcare">Healthcare Camps (Clinic hospitality, inventory assistance)</option>
                      <option value="water">Clean Water Installs (Logistic planning, community surveys)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Short Message / Experience (Optional)</label>
                    <textarea 
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share why you want to join, or previous volunteer experiences..."
                      rows={2}
                      className="w-full bg-white border border-stone-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#034a38] focus:border-transparent outline-none transition-all resize-none"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-[11px] text-stone-500 py-1 bg-emerald-50/50 border border-emerald-100 rounded-lg px-2.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>We value your privacy. Your data stays securely stored with KHAyr.</span>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting || !name || !email || !phone}
                    className="w-full bg-[#033428] hover:bg-[#02241b] text-white font-bold py-3 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Registering...</span>
                      </>
                    ) : (
                      <>
                        <Heart className="w-4 h-4 fill-white" />
                        <span>Register as Volunteer Now</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="volunteer-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-4 py-8"
              >
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto animate-bounce">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-neutral-900">Welcome To The Family!</h3>
                <p className="text-sm text-stone-600 max-w-sm mx-auto">
                  Thank you, <strong className="text-neutral-900">{name}</strong>. Your registrations for the{' '}
                  <strong className="text-emerald-700">{program === 'education' ? 'Education Support' : program === 'food' ? 'Food Relief' : program === 'healthcare' ? 'Health Camps' : 'Community Service'}</strong>{' '}
                  group was recorded. 
                </p>
                <p className="text-xs text-stone-500 max-w-xs mx-auto">
                  One of our lead coordinators will reach out to you via WhatsApp / email within 24 to 48 hours for the onboarding call.
                </p>
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      resetForm();
                    }}
                    className="bg-[#033428] hover:bg-[#02241b] text-white font-bold py-2.5 px-6 rounded-xl transition-all"
                  >
                    Close Window
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
