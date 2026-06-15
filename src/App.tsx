/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Programs from './components/Programs';
import About from './components/About';
import Testimonials from './components/Testimonials';
import News from './components/News';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import DonateModal from './components/DonateModal';
import VolunteerModal from './components/VolunteerModal';
import SubPages from './components/SubPages';

import { testimonialsData } from './data';
import { Testimonial, DonationRecord, VolunteerRecord } from './types';
import { Heart, Sparkles, CheckCircle, Smartphone, UserCheck, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#home';
      const page = hash.replace('#', '');
      
      const supportedSubPages = ['about', 'programs', 'impact', 'news', 'contact', 'donate', 'privacy', 'terms'];
      if (supportedSubPages.includes(page)) {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setCurrentPage('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Modal states
  const [donateModalOpen, setDonateModalOpen] = useState(false);
  const [volunteerModalOpen, setVolunteerModalOpen] = useState(false);
  
  // Dynamic collections (allowing live modifications in the UI)
  const [testimonials, setTestimonials] = useState<Testimonial[]>(testimonialsData);
  const [activeDonations, setActiveDonations] = useState<DonationRecord[]>([]);
  const [volunteers, setVolunteers] = useState<VolunteerRecord[]>([]);
  
  // Real-time general search filtering
  const [searchQuery, setSearchQuery] = useState('');
  
  // Selected campaign context for donation modal shortcut
  const [selectedCampaign, setSelectedCampaign] = useState<string>('general');

  // Trigger donation modal for specific program
  const handleDonateCampaign = (campaignId: string) => {
    setSelectedCampaign(campaignId);
    window.location.hash = '#donate';
  };

  // General donation trigger
  const handleDonateGeneral = () => {
    setSelectedCampaign('general');
    window.location.hash = '#donate';
  };

  // Volunteer Trigger
  const handleOpenVolunteer = () => {
    window.location.hash = '#contact';
  };

  // Safe append helper states
  const handleAddDonation = (record: DonationRecord) => {
    setActiveDonations((prev) => [record, ...prev]);
  };

  const handleAddVolunteer = (record: VolunteerRecord) => {
    setVolunteers((prev) => [record, ...prev]);
  };

  const handleAddTestimonial = (testimonial: Testimonial) => {
    setTestimonials((prev) => [...prev, testimonial]);
  };

  // Dynamic toast or notice indicator of a live platform activity
  const totalLiveDonatedValue = activeDonations.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="min-h-screen bg-stone-55 flex flex-col font-sans select-none antialiased">
      {/* Navbar Header with Search filter */}
      <Navbar 
        onDonateClick={handleDonateGeneral} 
        onSearchChange={setSearchQuery} 
        searchVal={searchQuery} 
      />

      {/* Floating interactive alerts informing of active donations during preview sessions */}
      {activeDonations.length > 0 && (
        <div className="fixed bottom-6 left-6 z-40 max-w-sm pointer-events-none space-y-2">
          <AnimatePresence>
            {activeDonations.slice(0, 2).map((don, idx) => (
              <motion.div
                key={don.id}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-white border border-emerald-100 p-4 rounded-xl shadow-lg flex items-start space-x-3 pointer-events-auto"
              >
                <div className="p-2 bg-emerald-100 rounded-full text-emerald-600 shrink-0">
                  <Heart className="w-4 h-4 fill-emerald-600/20" />
                </div>
                <div className="text-left text-xs">
                  <span className="font-extrabold text-[#033428] block">Recent Support!</span>
                  <p className="text-stone-500 font-medium mt-0.5">
                    <strong>{don.donorName}</strong> donated{' '}
                    <strong className="text-emerald-700">{don.currency === 'PKR' ? `Rs. ${don.amount.toLocaleString()}` : `$${don.amount}`}</strong> to {don.campaign}.
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Main Sections Body */}
      <main className="flex-grow">
        {/* Search Helper Filter Notice if query is active */}
        {searchQuery && (
          <div className="bg-amber-50 border-y border-amber-200/60 py-3 text-center text-xs font-semibold text-amber-900 flex items-center justify-center space-x-2">
            <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
            <span>Active general filter: Showing sections matching "{searchQuery}"</span>
            <button 
              type="button"
              onClick={() => setSearchQuery('')}
              className="underline text-stone-600 hover:text-black ml-2 font-bold"
            >
              Reset Filter
            </button>
          </div>
        )}

        {currentPage === 'home' ? (
          <>
            {/* Hero Illustration Screen */}
            <Hero 
              onDonateClick={handleDonateGeneral} 
              onLearnMoreClick={() => {
                window.location.hash = '#about';
              }} 
            />

            {/* Highlight numerical counters */}
            <Stats />

            {/* What We Do collection with individual campaigns routing */}
            <Programs 
              onDonateClick={handleDonateCampaign} 
              onVolunteerClick={handleOpenVolunteer}
              filterQuery={searchQuery}
            />

            {/* About detail block */}
            <About 
              onLearnMoreClick={() => {
                window.location.hash = '#about';
              }}
              onDonateClick={handleDonateGeneral}
            />

            {/* Dynamic speech testimonials sliders */}
            <Testimonials 
              testimonials={testimonials} 
              onAddTestimonial={handleAddTestimonial} 
            />

            {/* Recent chronicles/news drawer */}
            <News 
              onDonateClick={handleDonateGeneral} 
              filterQuery={searchQuery}
            />

            {/* Subscribe updates banner */}
            <Newsletter />
          </>
        ) : (
          <SubPages 
            currentPage={currentPage}
            onNavigate={(p) => { window.location.hash = `#${p}`; }}
            onAddDonation={handleAddDonation}
            onAddVolunteer={handleAddVolunteer}
            activeDonations={activeDonations}
            volunteers={volunteers}
          />
        )}

        {/* Interactive mock stats tracker for live active volunteers / session donation totals */}
        {(volunteers.length > 0 || activeDonations.length > 0) && (
          <section className="py-8 bg-amber-50/20 border-t border-stone-250 text-neutral-800">
            <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
              <span className="text-[10px] uppercase font-black tracking-widest text-[#d97706]">Preview Dashboard Activity</span>
              <h4 className="font-extrabold text-[#033428] text-base">Your Interaction Summary</h4>
              <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
                {activeDonations.length > 0 && (
                  <div className="bg-white p-3 rounded-xl border border-stone-200 text-center">
                    <span className="text-xl font-black text-emerald-800">
                      ${totalLiveDonatedValue.toLocaleString()}+ 
                    </span>
                    <p className="text-[10px] text-stone-500 font-bold mt-1">Simulated USD Raised</p>
                  </div>
                )}
                {volunteers.length > 0 && (
                  <div className="bg-white p-3 rounded-xl border border-stone-200 text-center col-span-2 sm:col-span-1">
                    <span className="text-xl font-black text-[#033428] flex items-center justify-center gap-1">
                      <UserCheck className="w-5 h-5 text-[#d97706]" /> {volunteers.length}
                    </span>
                    <p className="text-[10px] text-stone-500 font-bold mt-1">Pending Volunteers</p>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Base Columns Footer */}
      <Footer 
        onDonateClick={handleDonateGeneral} 
        onVolunteerClick={handleOpenVolunteer} 
      />

      {/* MODALS */}
      <AnimatePresence>
        {donateModalOpen && (
          <DonateModal 
            isOpen={donateModalOpen} 
            onClose={() => setDonateModalOpen(false)} 
            initialCampaign={selectedCampaign}
            onAddDonation={handleAddDonation}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {volunteerModalOpen && (
          <VolunteerModal 
            isOpen={volunteerModalOpen} 
            onClose={() => setVolunteerModalOpen(false)} 
            onAddVolunteer={handleAddVolunteer}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
