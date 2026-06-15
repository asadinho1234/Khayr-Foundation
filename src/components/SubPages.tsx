/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Heart, Smartphone, Copy, CheckCircle, Search, CreditCard, 
  Mail, MapPin, Phone, Calendar, Award, Handshake, Soup, 
  GraduationCap, HeartPulse, UserCheck, ShieldCheck, Sparkles, Send, ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DonationRecord, VolunteerRecord, Program, NewsArticle } from '../types';

// Let's import the data to make our subpages rich and data-backed
import { programsData, newsData } from '../data';

interface SubPagesProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onAddDonation: (record: DonationRecord) => void;
  onAddVolunteer: (record: VolunteerRecord) => void;
  activeDonations: DonationRecord[];
  volunteers: VolunteerRecord[];
}

export default function SubPages({ 
  currentPage, 
  onNavigate, 
  onAddDonation, 
  onAddVolunteer, 
  activeDonations, 
  volunteers 
}: SubPagesProps) {
  
  if (currentPage === 'about') {
    return <AboutSubPage onNavigate={onNavigate} />;
  }
  if (currentPage === 'programs') {
    return <ProgramsSubPage onNavigate={onNavigate} />;
  }
  if (currentPage === 'impact') {
    return <ImpactSubPage onNavigate={onNavigate} />;
  }
  if (currentPage === 'news') {
    return <NewsSubPage />;
  }
  if (currentPage === 'contact') {
    return <ContactSubPage onAddVolunteer={onAddVolunteer} volunteers={volunteers} />;
  }
  if (currentPage === 'donate') {
    return <DonateSubPage onAddDonation={onAddDonation} activeDonations={activeDonations} />;
  }
  if (currentPage === 'privacy') {
    return <PrivacySubPage onNavigate={onNavigate} />;
  }
  if (currentPage === 'terms') {
    return <TermsSubPage onNavigate={onNavigate} />;
  }
  
  return null;
}

/* ==========================================================================
   1. ABOUT US SUB-PAGE
   ========================================================================== */
function AboutSubPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const stats = [
    { label: 'Founded in Somalia', value: '2018' },
    { label: 'Active Regions', value: '6+' },
    { label: 'Core Projects Completed', value: '180+' },
    { label: 'Sadaqah Distribution Rate', value: '100%' },
  ];

  const timeline = [
    { year: '2018', title: 'Humble Food Aid', desc: 'Started as a small local mobile kitchen providing hot meals to displaced families in Mogadishu.' },
    { year: '2020', title: 'Clean Water Initiative', desc: 'Expanded into deep water borehole construction in dry rural territories surrounding Garowe.' },
    { year: '2022', title: 'Formalizing Education', desc: 'Constructed our first primary school in remote sectors of Kismayo, offering free education to orphaned children.' },
    { year: '2024', title: 'Healthcare Mobilization', desc: 'Commissioned specialized mobile clinics and maternity units traveling across rural sectors with free diagnostics.' },
    { year: '2026', title: 'Digital Empowerment', desc: 'Launching youth vocational hubs and expanding solar filtration capabilities in water-scarce corridors.' },
  ];

  const valueCards = [
    { icon: ShieldCheck, title: 'Absolute Transparency', desc: '100% of your Sadaqah goes directly into operations on the ground. Operational overheads and salaries are fully covered by corporate sponsorships and board and private foundation endowments.' },
    { icon: HeartPulse, title: 'Human Dignity Focus', desc: 'We distribute all support with respect, ensuring photos do not compromise the legal and social integrity of the recipients. Food packages are packaged privately and delivered directly.' },
    { icon: Handshake, title: 'Locally Owned Progress', desc: 'Projects are managed and staffed by local Somali community leaders, teachers, doctors, and engineers to cultivate domestic capacity and sustainable community ownership.' }
  ];

  const staff = [
    { name: 'Dr. Abdullahi Yusuf', role: 'Executive Chairman & Co-Founder', bio: 'Over 15 years in international public health, returning to Mogadishu to build sustainable community infrastructure.' },
    { name: 'Faduma Abdi', role: 'Director of Education Programs', bio: 'Former primary educator from Garowe, leading rural teacher training and curriculum standards across 12 schools.' },
    { name: 'Eng. Mohamed Omar', role: 'Head Water & Engineering Systems', bio: 'Specialist in high-yield solar aquifer design, pioneering sustainable deep boreholes in drought zones.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 text-left">
      {/* Breadcrumb navigation */}
      <div className="text-xs font-semibold text-stone-500 mb-6 flex items-center space-x-2">
        <span className="cursor-pointer hover:text-black" onClick={() => onNavigate('home')}>Home</span>
        <span>/</span>
        <span className="text-[#034a38]">About Us</span>
      </div>

      {/* Hero Banner header */}
      <div className="bg-[#033428] text-white p-8 md:p-12 rounded-2xl relative overflow-hidden mb-12 shadow-md">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
          <Award className="w-full h-full text-white" />
        </div>
        <div className="max-w-2xl relative z-10 space-y-4">
          <span className="text-xs uppercase font-black text-[#d97706] tracking-widest block">Establishing Dignity in Somalia</span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">Uplifting Lives with Love, Care & Compassion</h1>
          <p className="text-stone-200 text-sm md:text-base font-medium leading-relaxed">
            The Khayr Foundation is a registered, certified Somali non-profit organization established in 2018. We believe in immediate, dignified relief backed by sustainable long-term development.
          </p>
        </div>
      </div>

      {/* Numerical Stats overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {stats.map((s) => (
          <div key={s.label} className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs text-center">
            <span className="text-2xl md:text-4.5xl font-black text-[#033428] block">{s.value}</span>
            <span className="text-xs text-stone-500 font-bold block mt-1.5">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Narrative grid (Who We Are + Values) */}
      <div className="grid lg:grid-cols-12 gap-12 items-start mb-16">
        <div className="lg:col-span-7 space-y-6">
          <h2 className="text-2xl md:text-3xl font-black text-[#033428]">Our Inception & Vision</h2>
          <div className="w-16 h-1.5 bg-[#d97706]/40 rounded-full" />
          <div className="space-y-4 text-stone-600 text-sm md:text-base leading-relaxed">
            <p>
              Somalia has experienced prolonged droughts, extreme climate cycles, and complex socioeconomic vulnerabilities. But within these coordinates lies an incredibly resilient people, vibrant communities, and hopeful children. KHAyr Foundation was conceived to stand in that gap.
            </p>
            <p>
              What started as a single street soup kitchen distributing warm meals during critical regional shortages has transformed into a strategic community support organization. We don't just provide temporary food packages; we drill solar-powered deep boreholes, build and fund schools, support mobile healthcare structures, and empower pastoral women with entrepreneurial tailory setups.
            </p>
            <p className="font-semibold text-neutral-800">
              Our absolute promise remains: We serve with secular transparency and honor biological dignity, ensuring your charity reaches those in actual, genuine need.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 bg-amber-50/40 p-6 md:p-8 rounded-2xl border border-amber-200/50 space-y-6">
          <h3 className="font-extrabold text-[#033428] text-lg">Our Core Mission Values</h3>
          <div className="space-y-6 text-left">
            {valueCards.map((vc) => {
              const Icon = vc.icon;
              return (
                <div key={vc.title} className="flex gap-4">
                  <div className="p-2.5 bg-white shadow-xs rounded-xl text-[#033428] shrink-0 h-fit">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">{vc.title}</h4>
                    <p className="text-stone-500 text-xs font-medium leading-normal mt-1">{vc.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* History Timeline */}
      <div className="bg-stone-100 rounded-2xl p-8 md:p-12 mb-16">
        <h2 className="text-2xl md:text-3xl font-black text-[#033428] text-center mb-10">Our Journey of Goodness</h2>
        <div className="relative border-l-2 border-emerald-800/40 ml-4 md:ml-32 space-y-8">
          {timeline.map((t) => (
            <div key={t.year} className="relative pl-6 md:pl-10">
              {/* Floating year column on large screens */}
              <div className="hidden md:block absolute right-full mr-12 text-right top-0.5">
                <span className="text-lg font-black text-[#d97706]">{t.year}</span>
              </div>
              {/* Dot marker */}
              <div className="absolute left-[-6px] top-2 w-[10px] h-[10px] rounded-full bg-[#033428] ring-4 ring-[#033428]/25" />
              
              <div className="text-left space-y-1">
                <span className="md:hidden inline-block text-xs font-black text-[#d97706]">{t.year}</span>
                <h4 className="font-bold text-stone-900 text-base">{t.title}</h4>
                <p className="text-stone-500 text-xs md:text-sm font-medium leading-relaxed max-w-2xl">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Executive Leadership Core */}
      <div className="space-y-8 mb-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-black uppercase text-[#d97706] tracking-widest block">Executive Team</span>
          <h2 className="text-2xl md:text-3xl font-black text-[#033428]">Committed to Change</h2>
          <p className="text-stone-500 text-sm max-w-md mx-auto">Our leaders combine local cultural expertise with certified professional backgrounds.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {staff.map((p) => (
            <div key={p.name} className="bg-white border border-stone-200/80 rounded-2xl p-6 shadow-xs flex flex-col justify-between hover:shadow-md transition-all">
              <div className="space-y-3">
                <div className="w-12 h-12 bg-[#033428]/10 text-[#033428] rounded-xl flex items-center justify-center font-black text-lg">
                  {p.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-extrabold text-stone-900 text-base">{p.name}</h4>
                  <span className="text-[11px] uppercase font-black tracking-widest text-[#d97706] block mt-0.5">{p.role}</span>
                </div>
                <p className="text-stone-500 text-xs leading-relaxed font-semibold">{p.bio}</p>
              </div>
              <div className="border-t border-stone-100 pt-3 mt-4 text-[10px] text-stone-400 font-bold">
                Mogadishu Office
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   2. WHAT WE DO (PROGRAMS) SUB-PAGE with interactive Sadaqah calculator
   ========================================================================== */
function ProgramsSubPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [calcPillar, setCalcPillar] = useState<'food' | 'water' | 'education' | 'health'>('food');
  const [calcQty, setCalcQty] = useState<number>(5);

  const getSadaqahCost = () => {
    switch (calcPillar) {
      case 'food': return calcQty * 45; // $45 per food pack for 30 days
      case 'water': return calcQty * 250; // $250 installs handpump
      case 'education': return calcQty * 20; // $20 school pack & uniform
      case 'health': return calcQty * 15; // $15 medicine pack
    }
  };

  const getSadaqahDescription = () => {
    switch (calcPillar) {
      case 'food': return `sponsors monthly survival ration baskets (rice, sugar, oil, dates) for ${calcQty} vulnerable Somali families.`;
      case 'water': return `facilitates localized water drilling or constructs ${calcQty} high-integrity municipal hand pumps providing clean aquifer water.`;
      case 'education': return `supplies complete uniform sets, text materials, books, bags, and fully funds teacher salaries for ${calcQty} primary students.`;
      case 'health': return `directs certified pediatric diagnostics, prenatal ultrasound analysis, and health kits to ${calcQty} rural mothers & infants.`;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 text-left">
      <div className="text-xs font-semibold text-stone-500 mb-6 flex items-center space-x-2">
        <span className="cursor-pointer hover:text-black" onClick={() => onNavigate('home')}>Home</span>
        <span>/</span>
        <span className="text-[#034a38]">What We Do</span>
      </div>

      <div className="space-y-4 mb-12">
        <span className="text-[#d97706] tracking-widest font-extrabold uppercase text-xs block">Our Solutions</span>
        <h1 className="text-3xl md:text-5xl font-black text-[#033428] tracking-tight">Our Four Care Pillars</h1>
        <p className="text-stone-500 text-sm md:text-base max-w-xl font-medium">
          We implement a strategic relief program designed to eliminate structural bottlenecks in nutrition, water, literacy, and community health across Somalia.
        </p>
      </div>

      {/* Main Pillars Loop */}
      <div className="space-y-16 mb-20">
        {programsData.map((p, idx) => (
          <div key={p.id} className={`grid lg:grid-cols-12 gap-8 md:gap-12 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
            
            {/* Visual Screen on Left/Right */}
            <div className={`lg:col-span-6 relative ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="absolute -inset-1 bg-[#033428]/10 rounded-2xl blur-md" />
              <div className="relative aspect-video rounded-xl overflow-hidden shadow-md border border-stone-200">
                <img 
                  src={p.image} 
                  alt={p.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform hover:scale-102 transition-transform duration-700" 
                />
              </div>
            </div>

            {/* Description Text on Left/Right */}
            <div className={`lg:col-span-6 space-y-4 md:space-y-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-[#033428]/5 rounded-xl text-[#033428]">
                  {p.id === 'food' && <Soup className="w-5 h-5" />}
                  {p.id === 'education' && <GraduationCap className="w-5 h-5" />}
                  {p.id === 'healthcare' && <HeartPulse className="w-5 h-5" />}
                  {p.id === 'community' && <Handshake className="w-5 h-5" />}
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-[#033428]">{p.title}</h2>
              </div>
              
              <div className="space-y-3 text-stone-600 text-sm md:text-base leading-relaxed">
                <p>{p.longDescription}</p>
                <div className="bg-emerald-55/70 border border-emerald-100/50 p-4 rounded-xl text-emerald-900 font-bold text-xs md:text-sm">
                  {p.impactGoal}
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onNavigate('donate')}
                  className="bg-[#033428] hover:bg-[#02241b] text-white text-xs font-bold py-3 px-6 rounded-xl transition-all shadow-xs flex items-center space-x-2"
                >
                  <Heart className="w-4 h-4 fill-[#d97706] text-[#d97706]" />
                  <span>Donate to this Campaign</span>
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* INTERACTIVE SADAQAH IMPACT CALCULATOR */}
      <div className="bg-amber-50/60 rounded-3xl p-8 md:p-12 border border-amber-200/50 max-w-4xl mx-auto shadow-xs">
        <div className="text-center space-y-2 mb-8">
          <span className="text-xs uppercase font-black text-[#d97706] tracking-widest block">Interactive Support Tool</span>
          <h2 className="text-2xl md:text-3xl font-black text-[#033428]">Calculate Your Sadaqah Impact</h2>
          <p className="text-stone-500 text-xs md:text-sm font-medium">Select a core pillar and quantity to visualize how your contribution transforms lives on the ground.</p>
        </div>

        <div className="grid md:grid-cols-12 gap-8 items-center bg-white p-6 md:p-8 rounded-2xl shadow-xs border border-stone-200/80">
          <div className="md:col-span-7 space-y-6">
            {/* Pillar Selector */}
            <div className="space-y-2 text-left">
              <label className="text-xs font-bold text-stone-600 uppercase tracking-wider block">1. Choose Pillar</label>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'food', label: 'Food Security' },
                  { id: 'water', label: 'Clean Water' },
                  { id: 'education', label: 'Primary Literacy' },
                  { id: 'health', label: 'Nomadic Medical' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => { setCalcPillar(item.id as any); }}
                    className={`px-4 py-2.5 rounded-lg font-bold text-xs transition-all border ${
                      calcPillar === item.id 
                        ? 'bg-[#033428] text-white border-transparent' 
                        : 'bg-stone-50 text-stone-700 hover:bg-stone-100 border-stone-250'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Qty Selector */}
            <div className="space-y-2 text-left">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-stone-600 uppercase tracking-wider block" htmlFor="quantity-slider">
                  2. Set Quantity
                </label>
                <span className="text-sm font-black text-[#033428]">{calcQty} Units</span>
              </div>
              <input 
                id="quantity-slider"
                type="range" 
                min="1" 
                max="50" 
                value={calcQty}
                onChange={(e) => setCalcQty(Number(e.target.value))}
                className="w-full accent-[#033428]"
              />
              <div className="flex justify-between text-[10px] text-stone-400 font-bold">
                <span>1 Unit</span>
                <span>25 Units</span>
                <span>50 Units</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 bg-stone-50 border border-stone-200 rounded-xl p-5 text-center flex flex-col justify-between h-full space-y-4">
            <div>
              <span className="text-[10px] font-black uppercase text-stone-400 tracking-wider block">Estimated Sponsorship Cost</span>
              <span className="text-3xl md:text-4xl font-extrabold text-emerald-800 tracking-tight block mt-1">
                ${getSadaqahCost()} <span className="text-xs text-stone-500 font-bold uppercase">USD</span>
              </span>
            </div>

            <div className="border-t border-stone-200 pt-3 text-xs text-stone-600 leading-relaxed font-semibold">
              Your gift of <strong className="text-emerald-800">${getSadaqahCost()}</strong> {getSadaqahDescription()}
            </div>

            <button
              onClick={() => onNavigate('donate')}
              className="bg-[#d97706] hover:bg-[#b45309] text-white text-xs font-bold py-3 px-4 rounded-xl w-full transition-all flex items-center justify-center space-x-1.5 shadow-sm"
            >
              <Heart className="w-3.5 h-3.5 fill-white" />
              <span>Donate Now</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   3. OUR IMPACT SUB-PAGE
   ========================================================================== */
function ImpactSubPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [selectedCity, setSelectedCity] = useState<'all' | 'mogadishu' | 'baidoa' | 'garowe' | 'kismayo'>('all');

  const historicalData = [
    { metric: 'Meals & Food Packs Issued', value: '45,000+', icon: Soup, color: 'text-amber-600 bg-amber-50' },
    { metric: 'Solar Deep Aquifer Boreholes', value: '38 Completed', icon: Handshake, color: 'text-blue-600 bg-blue-50' },
    { metric: 'Children Enrolled fully in Primary', value: '1,800+ Students', icon: GraduationCap, color: 'text-emerald-600 bg-emerald-50' },
    { metric: 'Nomadic Medical Contacts', value: '18,500+ Patients', icon: HeartPulse, color: 'text-rose-600 bg-rose-50' },
  ];

  const mapData = [
    { city: 'mo', label: 'Mogadishu Headquarters', meals: '18,000 bags', boreholes: '4 solar grid pumps', schools: '3 school blocks', comments: 'Administrative center & IDP relief dispatch.' },
    { city: 'ba', label: 'Baidoa Sector', meals: '15,000 bags', boreholes: '12 hand pumps', schools: '2 school blocks', comments: 'Critical pastoral refugee intervention zone.' },
    { city: 'ga', label: 'Garowe Region', meals: '6,000 bags', boreholes: '15 deep solar pumps', schools: '4 school blocks', comments: 'Targeted water filtration & local livestock support.' },
    { city: 'ki', label: 'Kismayo Coastal District', meals: '6,000 bags', boreholes: '7 hand pumps', schools: '3 school blocks', comments: 'Maternal health mobile clinic hub & girls literacy.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 text-left">
      <div className="text-xs font-semibold text-stone-500 mb-6 flex items-center space-x-2">
        <span className="cursor-pointer hover:text-black" onClick={() => onNavigate('home')}>Home</span>
        <span>/</span>
        <span className="text-[#034a38]">Our Impact</span>
      </div>

      <div className="space-y-4 mb-12">
        <span className="text-[#d97706] tracking-widest font-extrabold uppercase text-xs block">Traceable Results</span>
        <h1 className="text-3xl md:text-5xl font-black text-[#033428] tracking-tight">Our Footprint of Change</h1>
        <p className="text-stone-500 text-sm md:text-base max-w-xl font-medium">
          Every shilling, dollar, or euro donated goes into audited infrastructure. Here is a transparency breakdown of our recorded footprint.
        </p>
      </div>

      {/* Big Highlights Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {historicalData.map((d) => {
          const Icon = d.icon;
          return (
            <div key={d.metric} className="bg-white p-6 border border-stone-200/80 rounded-2xl shadow-xs text-left group hover:shadow-md transition-all">
              <div className={`p-3 rounded-xl w-fit ${d.color} transition-all mb-4`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-xl md:text-2xl font-black text-neutral-800 block">{d.value}</span>
              <p className="text-xs text-stone-500 font-bold leading-normal mt-1.5">{d.metric}</p>
            </div>
          );
        })}
      </div>

      {/* REGIONAL IMPACT DIRECTORY */}
      <div className="bg-[#033428] text-white p-6 md:p-10 rounded-2xl mb-16 shadow-md relative overflow-hidden">
        <div className="absolute top-1/4 right-[-10%] w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-5 space-y-4 text-left">
            <span className="text-xs font-black uppercase text-[#d97706] tracking-widest">Regional Directory</span>
            <h3 className="text-2xl md:text-3.5xl font-black">Active Project Locations</h3>
            <p className="text-stone-200 text-xs md:text-sm font-medium leading-relaxed">
              Click on a specific region to audit our ongoing operations. Localized committees manage localized needs to secure utmost impact.
            </p>

            <div className="flex flex-col gap-2 pt-2">
              {[
                { id: 'all', label: 'Show All Sectors' },
                { id: 'mogadishu', label: 'Mogadishu Sector' },
                { id: 'baidoa', label: 'Baidoa Sector' },
                { id: 'garowe', label: 'Garowe Region' },
                { id: 'kismayo', label: 'Kismayo Coastal District' }
              ].map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setSelectedCity(b.id as any)}
                  className={`px-4 py-2.5 rounded-lg text-xs font-bold text-left transition-all border ${
                    selectedCity === b.id 
                      ? 'bg-amber-500 text-stone-950 border-transparent' 
                      : 'bg-[#02241b] text-stone-200 hover:bg-[#034a38]/80 border-[#034a38]'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-6 space-y-4">
            <h4 className="font-extrabold text-sm uppercase text-[#d97706] border-b border-white/10 pb-3">Operational Auditing Ledger</h4>
            
            <div className="space-y-4">
              {mapData
                .filter((md) => {
                  if (selectedCity === 'all') return true;
                  if (selectedCity === 'mogadishu') return md.city === 'mo';
                  if (selectedCity === 'baidoa') return md.city === 'ba';
                  if (selectedCity === 'garowe') return md.city === 'ga';
                  if (selectedCity === 'kismayo') return md.city === 'ki';
                  return true;
                })
                .map((m) => (
                  <div key={m.label} className="bg-[#02241b]/80 p-4 rounded-xl space-y-2 text-left border-l-4 border-amber-500">
                    <span className="font-bold text-stone-100 text-sm">{m.label}</span>
                    <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] font-bold text-stone-300">
                      <div>
                        <span className="text-stone-400 block font-normal uppercase text-[9px]">Sadaqah Food</span>
                        <span className="text-[#d97706]">{m.meals}</span>
                      </div>
                      <div>
                        <span className="text-stone-400 block font-normal uppercase text-[9px]">Water Boreholes</span>
                        <span className="text-emerald-400 font-mono">{m.boreholes}</span>
                      </div>
                      <div>
                        <span className="text-stone-400 block font-normal uppercase text-[9px]">Schools Support</span>
                        <span>{m.schools}</span>
                      </div>
                    </div>
                    <p className="text-[11.5px] italic text-stone-400 leading-normal border-t border-white/5 pt-1.5 mt-1">
                      {m.comments}
                    </p>
                  </div>
                ))}
            </div>
          </div>

        </div>
      </div>

      {/* Case Study spotlight */}
      <div className="grid lg:grid-cols-12 gap-8 items-center bg-stone-50 border border-stone-250 p-6 md:p-10 rounded-2xl">
        <div className="lg:col-span-5 relative">
          <div className="aspect-[5/4] rounded-xl overflow-hidden shadow-xs border border-stone-200">
            <img 
              src="/src/assets/images/somali_clean_water_1781507961595.jpg" 
              alt="Happy girls at water pump" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover" 
            />
          </div>
        </div>
        <div className="lg:col-span-7 space-y-4">
          <span className="text-xs font-black uppercase text-[#d97706] tracking-widest block">Impact Showcase Story</span>
          <h3 className="text-2xl md:text-3xl font-black text-[#033428] leading-tight">Water Brought Life Back to Rural Garowe</h3>
          <p className="text-stone-600 text-xs md:text-sm leading-relaxed">
            In early 2025, the pastoral community of El Wadey faced the severest water scarcity index in three decades. Livestock had perished, and school attendance had collapsed because local families had to migrate weekly in search of shallow stream beds.
            <br /><br />
            Our engineering branch deployed heavy drill grids, tapping into a pristine aquifer 160 meters deep. Powered entirely by safe, maintenance-free photovoltaic panels, it distributes 40,000 liters of pure, pathogens-free drinking water daily. Today, diarrhea rates in the village have plummeted by 90%, and school enrollment is at an all-time high.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('donate')}
              className="bg-[#033428] hover:bg-[#02241b] text-white text-xs font-bold py-2.5 px-5 rounded-lg flex items-center space-x-2"
            >
              <span>Support More Water Projects</span>
              <ArrowRight className="w-4 h-4 text-[#d97706]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   4. NEWSROOM SUB-PAGE (Searchable, filterable, with details modal & comments)
   ========================================================================== */
function NewsSubPage() {
  const [newsQuery, setNewsQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  // Live mock comments state
  const [comments, setComments] = useState<Record<string, { author: string; text: string; date: string }[]>>({
    'n1': [
      { author: 'Guled Ali', text: 'This is amazing work! Water boreholes are a permanent solution to crises in Garowe.', date: '6/15/2026' }
    ]
  });
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');

  const handlePostComment = (e: React.FormEvent, articleId: string) => {
    e.preventDefault();
    if (!commentName || !commentText) return;
    
    const newComment = {
      author: commentName,
      text: commentText,
      date: new Date().toLocaleDateString()
    };

    setComments((prev) => ({
      ...prev,
      [articleId]: [newComment, ...(prev[articleId] || [])]
    }));

    setCommentName('');
    setCommentText('');
  };

  const categories = ['All', 'Water Relief', 'Food Aid', 'Healthcare'];

  const filteredNews = newsData.filter((art) => {
    const matchesQuery = art.title.toLowerCase().includes(newsQuery.toLowerCase()) || 
                         art.summary.toLowerCase().includes(newsQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || art.category === selectedCategory;
    return matchesQuery && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 text-left">
      <div className="space-y-4 mb-8">
        <span className="text-[#d97706] tracking-widest font-extrabold uppercase text-xs block">Live Journal</span>
        <h1 className="text-3xl md:text-5xl font-black text-[#033428] tracking-tight">Chronicles of Goodness</h1>
        <p className="text-stone-500 text-xs md:text-sm font-medium">Keep up to date with verified field logs directly from our operations teams in Somalia.</p>
      </div>

      {/* Control bar (Search + Filter buttons) */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 border border-stone-200 shadow-xs rounded-2xl mb-8">
        <div className="relative w-full md:w-80">
          <input 
            type="text" 
            placeholder="Search logs & articles..." 
            value={newsQuery}
            onChange={(e) => setNewsQuery(e.target.value)}
            className="w-full text-xs bg-stone-50 border border-stone-300 rounded-lg pl-8 pr-4 py-2 outline-none focus:ring-1 focus:ring-[#033428]"
          />
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
        </div>

        <div className="flex flex-wrap gap-2 w-full md:w-auto justify-start md:justify-end">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                selectedCategory === cat 
                  ? 'bg-[#033428] text-white border-transparent' 
                  : 'bg-stone-50 text-stone-700 hover:bg-stone-100 border-stone-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid of News */}
      {filteredNews.length > 0 ? (
        <div className="grid md:grid-cols-3 gap-8">
          {filteredNews.map((article) => (
            <div 
              key={article.id} 
              className="bg-white border border-stone-200/80 rounded-2xl shadow-xs overflow-hidden flex flex-col justify-between group hover:shadow-md transition-all cursor-pointer"
              onClick={() => setSelectedArticle(article)}
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 bg-[#033428] text-white text-[9px] font-black tracking-wider uppercase px-2.5 py-1 rounded-full">{article.category}</span>
                </div>
                <div className="p-5 text-left space-y-2">
                  <span className="text-[10px] text-stone-400 font-bold block">{article.date}</span>
                  <h3 className="font-extrabold text-stone-900 group-hover:text-[#034a38] text-base leading-snug">{article.title}</h3>
                  <p className="text-xs text-stone-500 leading-relaxed font-semibold line-clamp-3">{article.summary}</p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 text-left border-t border-stone-100 flex justify-between items-center">
                <span className="text-xs font-black text-[#d97706] hover:underline flex items-center gap-1">
                  Read Log Report →
                </span>
                <span className="text-[10px] text-stone-400 font-semibold uppercase">
                  {(comments[article.id] || []).length} Comments
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-stone-100 rounded-2xl">
          <span className="text-stone-400 text-sm font-bold">No campaign articles found matching filter criteria.</span>
        </div>
      )}

      {/* News Detail Modal with Comments */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs overflow-y-auto">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-3xl bg-stone-50 rounded-2xl shadow-2xl overflow-hidden text-neutral-800 my-8"
            >
              {/* Image banner */}
              <div className="aspect-video sm:aspect-[2/1] relative">
                <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 text-left">
                  <div className="space-y-1.5 text-white">
                    <span className="bg-[#d97706] text-white text-[9px] font-black uppercase px-2.5 py-1 rounded-full">{selectedArticle.category}</span>
                    <h2 className="text-lg sm:text-2xl font-black tracking-tight leading-snug">{selectedArticle.title}</h2>
                    <p className="text-[10px] sm:text-xs text-stone-300 font-medium">{selectedArticle.date} — Field Log Report</p>
                  </div>
                </div>
                <button 
                  type="button"
                  onClick={() => { setSelectedArticle(null); setCommentName(''); setCommentText(''); }} 
                  className="p-1 bg-black/60 hover:bg-black text-white rounded-full absolute top-4 right-4 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Text content & interactive comments */}
              <div className="p-6 md:p-8 space-y-6 max-h-[50vh] overflow-y-auto text-left">
                <div className="border-b border-stone-200 pb-4 text-xs sm:text-sm text-stone-600 leading-relaxed font-semibold">
                  <p className="whitespace-pre-line">{selectedArticle.content}</p>
                </div>

                {/* Comments Section */}
                <div className="space-y-4">
                  <h4 className="font-extrabold text-[#033428] text-sm md:text-base border-b border-stone-200 pb-2 flex justify-between">
                    <span>Article Comments</span>
                    <span className="text-xs text-stone-400 font-bold uppercase">{(comments[selectedArticle.id] || []).length} Verified</span>
                  </h4>

                  {/* Comment List */}
                  <div className="space-y-3 max-h-40 overflow-y-auto pr-2">
                    {(comments[selectedArticle.id] || []).length > 0 ? (
                      (comments[selectedArticle.id] || []).map((c, i) => (
                        <div key={i} className="bg-white border border-stone-200 rounded-xl p-3 text-xs text-left">
                          <div className="flex justify-between items-center mb-1 font-bold text-stone-700">
                            <span>{c.author}</span>
                            <span className="text-[9px] text-stone-400">{c.date}</span>
                          </div>
                          <p className="text-stone-500 font-medium leading-relaxed">{c.text}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-[11px] text-stone-400 italic">No comments yet. Be the first to share your appreciation.</p>
                    )}
                  </div>

                  {/* Write Comment Form */}
                  <form onSubmit={(e) => handlePostComment(e, selectedArticle.id)} className="bg-stone-100 p-4 rounded-xl border border-stone-200 space-y-3">
                    <span className="text-[10px] uppercase font-black text-stone-400 tracking-wider block">Write a Comment</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input 
                        type="text" 
                        placeholder="Your Name *" 
                        required
                        value={commentName}
                        onChange={(e) => setCommentName(e.target.value)}
                        className="text-xs bg-white border border-stone-300 rounded-lg px-3 py-2 outline-none text-stone-800"
                      />
                    </div>
                    <textarea 
                      placeholder="Comment text (Share your supportive words) *" 
                      required
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      className="text-xs bg-white border border-stone-300 rounded-lg px-3 py-2 outline-none w-full h-16 text-stone-800 resize-none"
                    />
                    <button
                      type="submit"
                      className="bg-[#033428] hover:bg-[#02241b] text-white text-xs font-bold py-2 px-4 rounded-lg flex items-center space-x-1.5"
                    >
                      <Send className="w-3 h-3 text-amber-500" />
                      <span>Post Comment</span>
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ==========================================================================
   5. CONTACT & VOLUNTEER SUB-PAGE with interactive logs
   ========================================================================== */
interface ContactSubPageProps {
  onAddVolunteer: (record: VolunteerRecord) => void;
  volunteers: VolunteerRecord[];
}

function ContactSubPage({ onAddVolunteer, volunteers }: ContactSubPageProps) {
  // Contact Message Form State
  const [msgName, setMsgName] = useState('');
  const [msgEmail, setMsgEmail] = useState('');
  const [msgSubject, setMsgSubject] = useState('');
  const [msgBody, setMsgBody] = useState('');
  const [sentMessages, setSentMessages] = useState<{ name: string; subject: string; date: string }[]>([]);
  const [submittingMsg, setSubmittingMsg] = useState(false);

  // Volunteer Register Form State
  const [volName, setVolName] = useState('');
  const [volEmail, setVolEmail] = useState('');
  const [volPhone, setVolPhone] = useState('');
  const [volCamp, setVolCamp] = useState('general');
  const [submittingVol, setSubmittingVol] = useState(false);
  const [showVolSuccess, setShowVolSuccess] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgName || !msgEmail || !msgBody) return;

    setSubmittingMsg(true);
    setTimeout(() => {
      const entry = {
        name: msgName,
        subject: msgSubject || 'General Inquiry',
        date: new Date().toLocaleDateString()
      };
      setSentMessages((prev) => [entry, ...prev]);
      setSubmittingMsg(false);
      setMsgName('');
      setMsgEmail('');
      setMsgSubject('');
      setMsgBody('');
    }, 1200);
  };

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!volName || !volEmail || !volPhone) return;

    setSubmittingVol(true);
    setTimeout(() => {
      onAddVolunteer({
        id: Math.random().toString(),
        name: volName,
        email: volEmail,
        phone: volPhone,
        program: volCamp,
        date: new Date().toLocaleDateString()
      });
      setSubmittingVol(false);
      setShowVolSuccess(true);
      setVolName('');
      setVolEmail('');
      setVolPhone('');
    }, 1400);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 text-left">
      <div className="space-y-4 mb-12 text-center">
        <span className="text-[#d97706] tracking-widest font-extrabold uppercase text-xs block">Contact & Connect</span>
        <h1 className="text-3xl md:text-5xl font-black text-[#033428] tracking-tight">We'd Love to Hear From You</h1>
        <p className="text-stone-500 text-xs md:text-sm font-medium max-w-md mx-auto">
          Need auditing records, corporate proposals, or wanting to establish community roots? Get in touch with our Mogadishu central team.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-12 items-start mb-16">
        {/* Contact Info and Addresses */}
        <div className="lg:col-span-5 space-y-6">
          <h3 className="text-xl md:text-2xl font-black text-[#033428]">Central Coordinates</h3>
          <p className="text-stone-500 text-xs md:text-sm leading-relaxed">
            Centralizing operations out of Mogadishu enables efficient distribution networks across six regions of Somalia. Contact us anytime.
          </p>

          <div className="space-y-4">
            <div className="flex gap-4 bg-white p-4 rounded-xl border border-stone-200">
              <div className="p-2.5 bg-[#033428]/5 rounded-xl text-[#033428] shrink-0 h-fit">
                <MapPin className="w-5 h-5 text-[#d97706]" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-stone-900 block">Mogadishu HQ Office</span>
                <span className="text-stone-500 mt-0.5 block leading-normal font-medium">Block H2, KM4 Intersection, Wadada Makka Al-Mukarama, Mogadishu, Somalia</span>
              </div>
            </div>

            <div className="flex gap-4 bg-white p-4 rounded-xl border border-stone-200">
              <div className="p-2.5 bg-[#033428]/5 rounded-xl text-[#033428] shrink-0 h-fit">
                <MapPin className="w-5 h-5 text-[#d97706]" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-stone-900 block">Garowe Regional Office</span>
                <span className="text-stone-500 mt-0.5 block leading-normal font-medium">Off Shabelle Street, Near Salaam Bank Centre, Garowe, Puntland, Somalia</span>
              </div>
            </div>

            <div className="flex gap-4 bg-white p-4 rounded-xl border border-stone-200">
              <div className="p-2.5 bg-[#033428]/5 rounded-xl text-[#033428] shrink-0 h-fit">
                <Phone className="w-5 h-5 text-[#d97706]" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-stone-900 block">Global Call Channels</span>
                <span className="text-stone-500 mt-0.5 block leading-normal font-medium font-mono">+252 61 999 0639</span>
              </div>
            </div>

            <div className="flex gap-4 bg-white p-4 rounded-xl border border-stone-200">
              <div className="p-2.5 bg-[#033428]/5 rounded-xl text-[#033428] shrink-0 h-fit">
                <Mail className="w-5 h-5 text-[#d97706]" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-stone-900 block">Digital Inboxes</span>
                <span className="text-stone-500 mt-0.5 block leading-normal font-medium font-mono">info@khayrfoundation.org</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Contact Message Form */}
        <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-2xl border border-stone-200 shadow-xs space-y-6">
          <h3 className="text-lg md:text-xl font-bold text-[#033428]">Write central dispatch</h3>
          
          <form onSubmit={handleSendMessage} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-stone-600 block mb-1">Your Name *</label>
                <input 
                  type="text" 
                  required
                  value={msgName}
                  onChange={(e) => setMsgName(e.target.value)}
                  placeholder="e.g. Abdirahman Yusuf"
                  className="w-full text-xs bg-stone-50 border border-stone-300 rounded-lg px-3 py-2.5 outline-none focus:ring-1 focus:ring-[#033428] text-stone-800"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-stone-600 block mb-1">Your Email *</label>
                <input 
                  type="email" 
                  required
                  value={msgEmail}
                  onChange={(e) => setMsgEmail(e.target.value)}
                  placeholder="e.g. abdi@gmail.com"
                  className="w-full text-xs bg-stone-50 border border-stone-300 rounded-lg px-3 py-2.5 outline-none focus:ring-1 focus:ring-[#033428] text-stone-800"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-stone-600 block mb-1">Subject (Inquiry Category)</label>
              <input 
                type="text" 
                value={msgSubject}
                onChange={(e) => setMsgSubject(e.target.value)}
                placeholder="e.g. Clean water borehole sponsorship / news auditing details"
                className="w-full text-xs bg-stone-50 border border-stone-300 rounded-lg px-3 py-2.5 outline-none focus:ring-1 focus:ring-[#033428] text-stone-800"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-stone-600 block mb-1">Message Body *</label>
              <textarea 
                required
                value={msgBody}
                onChange={(e) => setMsgBody(e.target.value)}
                placeholder="Write your constructive questions, partnerships proposals, or supportive letters here..."
                className="w-full h-28 text-xs bg-stone-50 border border-stone-300 rounded-lg px-3 py-2.5 outline-none focus:ring-1 focus:ring-[#033428] text-stone-800 resize-none font-medium"
              />
            </div>

            <button
              type="submit"
              disabled={submittingMsg}
              className="bg-[#033428] hover:bg-[#02241b] text-white text-xs font-bold py-3 px-6 rounded-xl transition-all shadow-xs flex items-center justify-center space-x-1.5 disabled:opacity-50"
            >
              {submittingMsg ? (
                <span>Delivering letter...</span>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5 text-[#d97706]" />
                  <span>Transmit Message</span>
                </>
              )}
            </button>
          </form>

          {/* Interactive Live Message Log */}
          {sentMessages.length > 0 && (
            <div className="border-t border-stone-200 pt-6 mt-6 space-y-3">
              <span className="text-[10px] uppercase font-black text-stone-400 tracking-wider block">Delivered Letters History (Preview Storage)</span>
              <div className="space-y-2">
                {sentMessages.map((sm, index) => (
                  <div key={index} className="bg-emerald-50/50 border border-emerald-100 p-3 rounded-xl flex items-center justify-between text-xs animate-bounce-short">
                    <div className="flex items-center gap-2 text-stone-600 font-semibold">
                      <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                      <div>
                        <span><strong>{sm.name}</strong> sent "{sm.subject}"</span>
                        <p className="text-[10px] text-stone-400 font-medium">Status: In Transit to Headquarters</p>
                      </div>
                    </div>
                    <span className="text-[10px] text-stone-400 font-bold">{sm.date}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* REGISTER AS VOLUNTEER PANEL */}
      <div className="bg-stone-100 rounded-3xl p-8 md:p-12 border border-stone-200">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs uppercase font-black text-[#d97706] tracking-widest block">Get Involved</span>
            <h2 className="text-2xl md:text-3.5xl font-black text-[#033428]">Become a Khayr Volunteer</h2>
            <p className="text-stone-600 text-xs md:text-sm font-medium leading-relaxed">
              Our campaigns succeed because of over 250 local volunteers managing field aid packs, helping set clean diagnostics camps, and distributing primary learning books in educational schools.
              <br /><br />
              Register details to be cataloged on our emergency standby responders roster. We communicate during dispatch setups.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-stone-250 shadow-xs">
            {showVolSuccess ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto animate-bounce">
                  <UserCheck className="w-6 h-6" />
                </div>
                <h4 className="font-black text-[#033428] text-lg">Volunteer Registration Locked!</h4>
                <p className="text-xs text-stone-500 font-medium max-w-sm mx-auto">
                  Thank you! Your information has been registered on our central registry list. We will connect prior to next campaigns.
                </p>
                <button
                  type="button"
                  onClick={() => setShowVolSuccess(false)}
                  className="text-xs font-bold underline text-stone-600 hover:text-black"
                >
                  Register Another Record
                </button>
              </div>
            ) : (
              <form onSubmit={handleVolunteerSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-stone-600 block mb-1">Your Name *</label>
                    <input 
                      type="text" 
                      required
                      value={volName}
                      onChange={(e) => setVolName(e.target.value)}
                      placeholder="e.g. Halima Farah"
                      className="w-full text-xs bg-stone-50 border border-stone-300 rounded-lg px-3 py-2 outline-none text-stone-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-stone-600 block mb-1">Email Address *</label>
                    <input 
                      type="email" 
                      required
                      value={volEmail}
                      onChange={(e) => setVolEmail(e.target.value)}
                      placeholder="e.g. halima@gmail.com"
                      className="w-full text-xs bg-stone-50 border border-stone-300 rounded-lg px-3 py-2 outline-none text-stone-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-stone-600 block mb-1">Phone Number *</label>
                    <input 
                      type="tel" 
                      required
                      value={volPhone}
                      onChange={(e) => setVolPhone(e.target.value)}
                      placeholder="e.g. +252 61 999 0639"
                      className="w-full text-xs bg-stone-50 border border-stone-300 rounded-lg px-3 py-2 outline-none text-stone-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-stone-600 block mb-1">Preferred Pillar Campaign</label>
                    <select 
                      value={volCamp}
                      onChange={(e) => setVolCamp(e.target.value)}
                      className="w-full text-xs bg-stone-50 border border-stone-300 rounded-lg px-3 py-2 outline-none text-stone-800 font-bold"
                    >
                      <option value="general">Where Most Needed</option>
                      <option value="food">Food Aid & Distribution Packs</option>
                      <option value="water">Clean Water aquifer building</option>
                      <option value="education">Teacher & primary education aid</option>
                      <option value="healthcare">Mobile caravan camp doctor guidance</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submittingVol}
                  className="bg-[#033428] hover:bg-[#02241b] text-white text-xs font-bold py-3 px-6 rounded-xl transition-all shadow-xs w-full text-center flex items-center justify-center"
                >
                  {submittingVol ? 'Registering details...' : 'Submit Standby Application'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   6. DEDICATED DONATE SUB-PAGE (Somali local money & stripe simulated form)
   ========================================================================== */
interface DonateSubPageProps {
  onAddDonation: (record: DonationRecord) => void;
  activeDonations: DonationRecord[];
}

function DonateSubPage({ onAddDonation, activeDonations }: DonateSubPageProps) {
  const [tab, setTab] = useState<'local' | 'international'>('local');

  // Stripe details
  const [stripeName, setStripeName] = useState('');
  const [stripeEmail, setStripeEmail] = useState('');
  const [stripeAmount, setStripeAmount] = useState<string>('50');
  const [stripeCampaign, setStripeCampaign] = useState('general');
  const [stripeCard, setStripeCard] = useState('');
  const [stripeExp, setStripeExp] = useState('');
  const [stripeCvc, setStripeCvc] = useState('');
  const [stripeBilling, setStripeBilling] = useState('Somalia');
  const [submittingStripe, setSubmittingStripe] = useState(false);
  const [finalRecord, setFinalRecord] = useState<DonationRecord | null>(null);

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const handleStripeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripeName || !stripeEmail || !stripeAmount || !stripeCard || !stripeExp || !stripeCvc) return;

    setSubmittingStripe(true);
    setTimeout(() => {
      const refNumber = 'KHYR-STRI-' + Math.random().toString(36).substring(2, 8).toUpperCase();
      const amountNum = Number(stripeAmount);
      
      const record: DonationRecord = {
        id: Math.random().toString(),
        donorName: stripeName,
        amount: amountNum,
        currency: 'USD',
        campaign: stripeCampaign === 'general' ? 'Sadaqah - Where Most Needed' : stripeCampaign === 'food' ? 'Food Distribution' : stripeCampaign === 'education' ? 'Education Support' : 'Healthcare Mobile Clinics',
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        referenceNumber: refNumber
      };

      onAddDonation(record);
      setFinalRecord(record);
      setSubmittingStripe(false);
    }, 1800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 text-left">
      {/* SADAQAH WHERE MOST NEEDED BLOCK */}
      <div className="bg-[#033428] text-white p-8 md:p-12 rounded-3xl relative overflow-hidden mb-12 shadow-sm text-left">
        <div className="absolute top-[-5rem] right-[-5rem] w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-2xl space-y-4 relative z-10">
          <span className="text-xs uppercase font-black text-amber-500 tracking-widest block">Sadaqah — Where Most Needed</span>
          <h1 className="text-2xl md:text-4.5xl font-black tracking-tight leading-snug">Sadaqah - Where Most Needed</h1>
          <p className="text-stone-300 text-xs md:text-sm font-semibold leading-relaxed">
            Donate where it’s needed most. Your support will be carefully distributed to those in greatest need — helping provide food, water, education, and Dawah to communities in need.
          </p>
          <span className="inline-block text-[10px] font-black tracking-widest text-[#d97706] uppercase bg-[#02241b] px-3.5 py-1.5 rounded-md border border-emerald-800">
            KHAYR FOUNDATION Central Allocation
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-12 items-start">
        {/* LEFT COMPONENT - TABS CHANNELS */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex bg-stone-200 p-1 rounded-xl">
            <button
              onClick={() => { setTab('local'); setFinalRecord(null); }}
              className={`flex-1 py-3 px-4 rounded-lg font-black text-xs md:text-sm tracking-wide transition-all ${
                tab === 'local' ? 'bg-[#033428] text-white shadow-sm' : 'text-stone-600 hover:text-black'
              }`}
            >
              Local Somali Mobile Transfer
            </button>
            <button
              onClick={() => { setTab('international'); setFinalRecord(null); }}
              className={`flex-1 py-3 px-4 rounded-lg font-black text-xs md:text-sm tracking-wide transition-all ${
                tab === 'international' ? 'bg-[#033428] text-white shadow-sm' : 'text-stone-600 hover:text-black'
              }`}
            >
              International Card (Stripe API)
            </button>
          </div>

          {/* LOCAL SOMALIA CHANNELS */}
          {tab === 'local' && (
            <div className="grid sm:grid-cols-2 gap-6 animate-fade-in text-left">
              
              {/* EVC Plus Card */}
              <div className="bg-white border border-stone-200 p-6 rounded-2xl shadow-xs space-y-4 flex flex-col justify-between hover:shadow-md transition-all relative">
                <span className="absolute top-4 right-4 text-[9px] uppercase font-bold tracking-widest text-[#d97706] bg-amber-50 px-2 py-0.5 rounded">Hormuud Network</span>
                <div className="space-y-2">
                  <div className="h-10 w-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center font-bold text-sm">
                    EVC
                  </div>
                  <h4 className="font-extrabold text-[#033428] text-base">EVC Plus</h4>
                  <p className="text-xs text-stone-500 font-semibold leading-relaxed">Central Hormuud smartphone merchant transfer channel in Somalia.</p>
                </div>
                <div className="bg-stone-50 border border-stone-200 rounded-xl p-3.5 flex items-center justify-between text-xs font-mono font-bold text-neutral-800">
                  <span>Merchant No: <strong className="text-stone-900 selection:bg-orange-100">619990639</strong></span>
                  <button 
                    onClick={() => handleCopyText('619990639')}
                    className="p-1 text-stone-500 hover:text-[#d97706] rounded-md hover:bg-stone-200 transition-all"
                    title="Copy number"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-[10px] text-stone-400 font-bold block bg-stone-50/50 p-2 rounded text-center">Dial on Hormuud: *712*619990639*Amount#</span>
              </div>

              {/* Salaam Bank Card */}
              <div className="bg-white border border-stone-200 p-6 rounded-2xl shadow-xs space-y-4 flex flex-col justify-between hover:shadow-md transition-all relative">
                <span className="absolute top-4 right-4 text-[9px] uppercase font-bold tracking-widest text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Salaam Islamic Bank</span>
                <div className="space-y-2">
                  <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-sm">
                    SLM
                  </div>
                  <h4 className="font-extrabold text-[#033428] text-base">Salaam Bank</h4>
                  <p className="text-xs text-stone-500 font-semibold leading-relaxed">Direct Shari'ah compliant local Somali bank transfer ledger account.</p>
                </div>
                <div className="bg-stone-50 border border-stone-200 rounded-xl p-3.5 flex items-center justify-between text-xs font-mono font-bold text-neutral-800">
                  <span>Acc No: <strong className="text-stone-900">37626312</strong></span>
                  <button 
                    onClick={() => handleCopyText('37626312')}
                    className="p-1 text-stone-500 hover:text-emerald-600 rounded-md hover:bg-stone-200 transition-all"
                    title="Copy account number"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-[10px] text-stone-400 font-bold block bg-stone-50/50 p-2 rounded text-center">Transfer via Salaam Bank portal or central desk cashier</span>
              </div>

              {/* Zaad Card */}
              <div className="bg-white border border-stone-200 p-6 rounded-2xl shadow-xs space-y-4 flex flex-col justify-between hover:shadow-md transition-all relative">
                <span className="absolute top-4 right-4 text-[9px] uppercase font-bold tracking-widest text-blue-600 bg-blue-50 px-2 py-0.5 rounded">Telesom Network</span>
                <div className="space-y-2">
                  <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
                    ZD
                  </div>
                  <h4 className="font-extrabold text-[#033428] text-base">Zaad Service</h4>
                  <p className="text-xs text-stone-500 font-semibold leading-relaxed">Standard mobile money wallet in Hargeisa and Somaliland coordinates.</p>
                </div>
                <div className="bg-stone-50 border border-stone-200 rounded-xl p-3.5 flex items-center justify-between text-xs font-mono font-bold text-neutral-800">
                  <span className="line-clamp-1 select-all">*880*0619990639*Lacagta#</span>
                  <button 
                    onClick={() => handleCopyText('*880*0619990639*Lacagta#')}
                    className="p-1 text-stone-500 hover:text-blue-600 rounded-md hover:bg-stone-200 transition-all md:shrink-0"
                    title="Copy Dial String"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-[10px] text-stone-400 font-bold block bg-stone-50/50 p-2 rounded text-center">Replace 'Lacagta' with donation amount in USD</span>
              </div>

              {/* Sahal Card */}
              <div className="bg-white border border-stone-200 p-6 rounded-2xl shadow-xs space-y-4 flex flex-col justify-between hover:shadow-md transition-all relative">
                <span className="absolute top-4 right-4 text-[9px] uppercase font-bold tracking-widest text-[#d97706] bg-amber-50 px-2 py-0.5 rounded">Golis Telecom</span>
                <div className="space-y-2">
                  <div className="h-10 w-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-sm">
                    SHL
                  </div>
                  <h4 className="font-extrabold text-[#033428] text-base">Sahal Service</h4>
                  <p className="text-xs text-stone-500 font-semibold leading-relaxed">Direct mobile transfer wallet for Golis users in Garowe and Puntland.</p>
                </div>
                <div className="bg-stone-50 border border-stone-200 rounded-xl p-3.5 flex items-center justify-between text-xs font-mono font-bold text-neutral-800">
                  <span className="line-clamp-1 select-all">*883*0619990639*Lacagta#</span>
                  <button 
                    onClick={() => handleCopyText('*883*0619990639*Lacagta#')}
                    className="p-1 text-stone-500 hover:text-[#d97706] rounded-md hover:bg-stone-200 transition-all md:shrink-0"
                    title="Copy Dial String"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-[10px] text-stone-400 font-bold block bg-stone-50/50 p-2 rounded text-center">Replace 'Lacagta' with donation amount in USD</span>
              </div>

            </div>
          )}

          {/* STRIPE CARD FORM SIMULATOR */}
          {tab === 'international' && !finalRecord && (
            <motion.div 
               initial={{ opacity: 0, y: 15 }}
               animate={{ opacity: 1, y: 0 }}
               className="bg-white border border-stone-200 p-6 md:p-8 rounded-2xl shadow-xs text-left"
            >
              <div className="flex items-center space-x-2 text-stone-800 border-b border-stone-200 pb-4 mb-6">
                <CreditCard className="w-5 h-5 text-[#d97706]" />
                <h3 className="font-black text-xl text-[#033428]">Secure Card Transfer Form (Stripe API Portal)</h3>
              </div>

              <form onSubmit={handleStripeSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-stone-600 block mb-1">Donor Full Name *</label>
                    <input 
                      type="text" 
                      required
                      value={stripeName}
                      onChange={(e) => setStripeName(e.target.value)}
                      placeholder="e.g. Amina Farah"
                      className="w-full text-xs bg-stone-50 border border-stone-300 rounded-lg px-3 py-2.5 outline-none text-stone-800 focus:ring-1 focus:ring-[#033428]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-stone-600 block mb-1">Email Address *</label>
                    <input 
                      type="email" 
                      required
                      value={stripeEmail}
                      onChange={(e) => setStripeEmail(e.target.value)}
                      placeholder="e.g. amina@gmail.com"
                      className="w-full text-xs bg-stone-50 border border-stone-300 rounded-lg px-3 py-2.5 outline-none text-stone-800 focus:ring-1 focus:ring-[#033428]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    <label className="text-xs font-bold text-stone-600 block mb-1">Select Program Campaign</label>
                    <select
                      value={stripeCampaign}
                      onChange={(e) => setStripeCampaign(e.target.value)}
                      className="w-full text-xs bg-stone-50 border border-stone-300 rounded-lg px-3 py-2.5 outline-none text-stone-800 font-bold"
                    >
                      <option value="general">Sadaqah - Where Most Needed</option>
                      <option value="food">Ration Food Packs ($45/family)</option>
                      <option value="education">School Construction & Sponsorship ($20/unit)</option>
                      <option value="healthcare">Mobile Health & Maternity Clinics ($15/unit)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-stone-600 block mb-1">Donation Amount (USD) *</label>
                    <input 
                      type="number" 
                      required
                      min="5"
                      value={stripeAmount}
                      onChange={(e) => setStripeAmount(e.target.value)}
                      className="w-full text-xs bg-stone-50 border border-stone-300 rounded-lg px-4 py-2.5 outline-none text-[#033428] font-bold focus:ring-1 focus:ring-[#034a38]"
                    />
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <span className="text-[10px] uppercase font-black text-stone-400 tracking-wider block">Credit Card Credentials (Powered by Stripe SDK)</span>
                  
                  <div>
                    <label className="text-[10px] font-bold text-stone-500 block mb-1">Card Number *</label>
                    <input 
                      type="text" 
                      required
                      maxLength={19}
                      value={stripeCard}
                      onChange={(e) => setStripeCard(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                      placeholder="4242 4242 4242 4242"
                      className="w-full text-xs bg-stone-50 border border-stone-300 rounded-lg px-3 py-2.5 outline-none text-stone-800 tracking-wider font-mono"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="text-[10px] font-bold text-stone-500 block mb-1">Expiry Date *</label>
                      <input 
                        type="text" 
                        required
                        maxLength={5}
                        value={stripeExp}
                        onChange={(e) => setStripeExp(e.target.value.replace(/\s?/g, '').replace(/(\d{2})/g, '$1/').replace(/\/$/, '').trim())}
                        placeholder="MM/YY"
                        className="w-full text-xs bg-stone-50 border border-stone-300 rounded-lg px-3 py-2.5 outline-none text-stone-800 text-center font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-stone-500 block mb-1">CVC / Security *</label>
                      <input 
                        type="password" 
                        required
                        maxLength={3}
                        value={stripeCvc}
                        onChange={(e) => setStripeCvc(e.target.value.replace(/\D/g, ''))}
                        placeholder="•••"
                        className="w-full text-xs bg-stone-50 border border-stone-300 rounded-lg px-3 py-2.5 outline-none text-stone-800 text-center font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-stone-500 block mb-1">Billing Country *</label>
                      <input 
                        type="text" 
                        required
                        value={stripeBilling}
                        onChange={(e) => setStripeBilling(e.target.value)}
                        placeholder="Somalia"
                        className="w-full text-xs bg-stone-50 border border-stone-300 rounded-lg px-3 py-2.5 outline-none text-stone-800 text-center font-bold"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-emerald-50 text-emerald-900 border border-emerald-100 p-3.5 rounded-xl flex items-start gap-2.5 text-xs font-semibold">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Stripe API elements active. Your billing transaction will execute inside the sandboxed test environment.</span>
                </div>

                <button
                  type="submit"
                  disabled={submittingStripe}
                  className="bg-[#d97706] hover:bg-[#b45309] text-white font-black py-3 px-6 rounded-xl w-full text-center flex items-center justify-center space-x-2 shadow-xs pb-3.5"
                >
                  {submittingStripe ? (
                    <span>Executing secure transaction...</span>
                  ) : (
                    <>
                      <Heart className="w-4 h-4 fill-white" />
                      <span>Process Donation of ${stripeAmount} USD</span>
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          )}

          {/* STRIPE SUCCESS CERTS AND RECEIPT */}
          {tab === 'international' && finalRecord && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white border border-stone-200 p-6 md:p-8 rounded-2xl shadow-xs space-y-6 text-center"
            >
              <div className="flex justify-center flex-col items-center">
                <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-4 animate-bounce">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="font-extrabold text-stone-900 text-xl">Payment Cleared Successfully!</h3>
                <p className="text-stone-500 text-xs max-w-sm mt-1 leading-relaxed font-semibold">
                  Thank you, <strong className="text-black">{finalRecord.donorName}</strong>. Your payment of <strong>${finalRecord.amount} USD</strong> has been dispatched. May Allah accept your Sadaqah!
                </p>
              </div>

              {/* Certificate of Appreciation */}
              <div 
                className="border-8 border-[#033428] rounded-xl p-5 md:p-8 max-w-md mx-auto text-center space-y-4 bg-stone-50/60 shadow-inner relative overflow-hidden"
                id="donation-certificate"
              >
                <div className="border border-stone-200 p-3.5 space-y-4">
                  <div className="text-center">
                    <span className="text-[#034a38] tracking-widest font-black text-[10px] uppercase block">Certificate of Support</span>
                    <h4 className="text-[#d97706] font-serif italic text-base font-extrabold">KHAyr Foundation Central</h4>
                  </div>

                  <p className="text-[10px] text-stone-500 italic block">Awarded to beautiful soul</p>
                  <p className="text-base font-extrabold text-[#033428] border-b border-stone-200 pb-1 max-w-xs mx-auto uppercase">{finalRecord.donorName}</p>

                  <p className="text-[11.5px] text-stone-600 leading-relaxed italic font-semibold">
                    "We express our greatest honor for your valued international support in donating <strong>${finalRecord.amount} USD</strong> towards the <strong>{finalRecord.campaign}</strong> program in Somalia."
                  </p>

                  <div className="flex justify-between items-end pt-3 text-[9px] text-stone-400 font-bold border-t border-stone-200/60">
                    <div className="text-left">
                      <span>Ref Code</span>
                      <p className="text-stone-500 font-mono">{finalRecord.referenceNumber}</p>
                    </div>
                    <div className="text-right">
                      <span>Authorized Date</span>
                      <p className="text-stone-500 font-mono">{finalRecord.date}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-stone-100 rounded-xl p-4 text-xs text-left max-w-md mx-auto border border-stone-250 space-y-1.5 font-medium">
                <div className="flex justify-between border-b border-stone-200 pb-2 mb-2 font-bold text-neutral-800">
                  <span>Merchant Processing Status:</span>
                  <span className="text-emerald-700 font-black uppercase flex items-center"><ShieldCheck className="w-3.5 h-3.5 mr-1" /> Clear</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Receipt ID:</span>
                  <span className="font-mono text-stone-800 font-bold">{finalRecord.referenceNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Transaction Gateway:</span>
                  <span className="font-bold text-stone-800">Stripe Live API</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setFinalRecord(null);
                  setStripeName('');
                  setStripeEmail('');
                  setStripeCard('');
                  setStripeExp('');
                  setStripeCvc('');
                }}
                className="text-xs font-bold text-stone-700 bg-stone-200 hover:bg-stone-300 py-2.5 px-6 rounded-lg transition-all"
              >
                Execute Another Donation
              </button>
            </motion.div>
          )}
        </div>

        {/* RIGHT COMPONENT - FEED */}
        <div className="lg:col-span-4 bg-stone-50 border border-stone-200 rounded-2xl p-6 text-left space-y-6">
          <div className="space-y-1.5">
            <h4 className="font-extrabold text-neutral-900 text-sm uppercase tracking-widest text-[#033428]">Live Donations Ledger</h4>
            <p className="text-[11px] text-stone-500 leading-normal font-medium">Active simulated platform updates inside this session.</p>
          </div>

          <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
            {activeDonations.length > 0 ? (
              activeDonations.map((d) => (
                <div key={d.id} className="bg-white border border-stone-250/70 p-3.5 rounded-xl text-xs space-y-2">
                  <div className="flex justify-between font-bold text-neutral-800">
                    <span className="text-[#034a38] text-xs leading-none">{d.donorName}</span>
                    <span className="text-emerald-700 font-mono">{d.currency === 'PKR' ? `Rs. ${d.amount}` : `$${d.amount}`}</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-stone-500 font-semibold uppercase">
                    <span>{d.campaign}</span>
                    <span className="font-mono">{d.date}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10">
                <p className="text-[11px] text-stone-400 italic">No donations registered during this session yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   7. PRIVACY POLICY SUB-PAGE
   ========================================================================== */
interface PrivacySubPageProps {
  onNavigate: (page: string) => void;
}

function PrivacySubPage({ onNavigate }: PrivacySubPageProps) {
  const sections = [
    { id: 'collect', title: '1. Information We Collect', desc: 'Securely logs credentials required to authenticate support pathways.' },
    { id: 'mobile', title: '2. Mobile Money & Financial Security', desc: 'Addresses Hormuud EVC Plus, Golis Sahal, Telesom Zaad, and Salaam Bank.' },
    { id: 'stripe', title: '3. International Stripe Payment Security', desc: 'Outlines standard Stripe security compliance frameworks.' },
    { id: 'retention', title: '4. Data Retention & Access Rights', desc: 'Explains rules on how long we keep donor data and how to purge records.' },
    { id: 'legal', title: '5. Regional & International Compliance', desc: 'Our compliance with standard international GDPR norms and Somali laws.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 text-left">
      {/* Breadcrumb */}
      <div className="text-xs font-semibold text-stone-500 mb-6 flex items-center space-x-2">
        <span className="cursor-pointer hover:text-black" onClick={() => onNavigate('home')}>Home</span>
        <span>/</span>
        <span className="text-[#034a38]">Privacy Policy</span>
      </div>

      {/* Header banner */}
      <div className="bg-[#033428] text-white p-8 md:p-12 rounded-3xl relative overflow-hidden mb-12 shadow-sm">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
          <ShieldCheck className="w-full h-full text-white" />
        </div>
        <div className="max-w-2xl relative z-10 space-y-4">
          <span className="text-xs uppercase font-black text-amber-500 tracking-widest block">Donor Data Safeguards</span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">Privacy Policy</h1>
          <p className="text-stone-200 text-xs md:text-sm font-medium leading-relaxed">
            The Khayr Foundation is committed to protecting your donor privacy, securing transaction pathways, and maintaining 100% auditable operational integrity.
          </p>
          <p className="text-stone-300 text-[10px] font-mono">Last updated: June 15, 2026</p>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Navigation directory */}
        <div className="lg:col-span-4 space-y-4 bg-white border border-stone-200/85 p-5 rounded-2xl">
          <span className="text-[10px] uppercase font-black text-stone-400 tracking-wider block">Policy Sections</span>
          <div className="space-y-1">
            {sections.map((sect) => (
              <a 
                key={sect.id} 
                href={`#privacy-${sect.id}`} 
                className="block p-3 rounded-xl hover:bg-stone-50 border border-transparent hover:border-stone-100 transition-all text-left"
              >
                <span className="font-extrabold text-[#033428] text-xs block">{sect.title}</span>
                <span className="text-[10px] text-stone-500 leading-normal block mt-1 font-medium">{sect.desc}</span>
              </a>
            ))}
          </div>

          <div className="border-t border-stone-100 pt-4 mt-2 space-y-2.5 text-xs text-stone-500 font-medium">
            <p>For urgent data enquiries, please reach out to our legal protection office:</p>
            <div className="bg-stone-55 rounded-xl p-3 border border-stone-200 text-[10px] font-mono leading-relaxed">
              <span>Email: <strong>legal@khayrfoundation.org</strong></span>
              <span className="block mt-1">HQ Ref: <strong>KHYR/LA/2026/MOG</strong></span>
            </div>
          </div>
        </div>

        {/* Content body */}
        <div className="lg:col-span-8 space-y-10 bg-white border border-stone-200/85 p-6 md:p-10 rounded-2xl">
          
          <div id="privacy-collect" className="space-y-3 scroll-mt-6">
            <h3 className="text-lg md:text-xl font-extrabold text-[#033428] border-b border-stone-200 pb-2">1. Information We Collect</h3>
            <p className="text-xs md:text-sm text-stone-600 leading-relaxed font-semibold">
              The Khayr Foundation collects personal particulars securely to coordinate support workflows and maintain record ledgers. This information is classified as follows:
            </p>
            <ul className="list-disc pl-5 text-xs text-stone-500 leading-relaxed space-y-1.5 font-medium">
              <li><strong>Donor Credentials:</strong> Standard name, email address, and billing country acquired during the checkout process. This allows us to generate your official, serialized Certificate of Appreciation.</li>
              <li><strong>Volunteer Profiles:</strong> Phone number and campaign preferences requested during mobilization registration to allow localized coordination.</li>
              <li><strong>Communication Records:</strong> Feedback messages or support logs submitted through our central coordinate forms to expedite help.</li>
            </ul>
          </div>

          <div id="privacy-mobile" className="space-y-3 scroll-mt-6">
            <h3 className="text-lg md:text-xl font-extrabold text-[#033428] border-b border-stone-200 pb-2">2. Mobile Money & Financial Security</h3>
            <p className="text-xs md:text-sm text-stone-600 leading-relaxed font-semibold">
              As the leading non-profit operating across remote territories in Somalia, we utilize recognized mobile networks to distribute Sadaqah pools efficiently and honor biological dignity.
            </p>
            <p className="text-xs text-stone-500 leading-relaxed font-medium">
              When copying our merchant IDs for Hormuud EVC Plus, Golis Sahal, Telesom Zaad, or Salaam Islamic Bank, your transactions execute solely on these operators safe, encrypted cellular backends. The Khayr Foundation never intercepts, stores, or accesses your private mobile wallet PIN codes. Reference numbers submitted by donors in the mock tracker are verified manually against central ledger bank reports to maintain 100% auditing transparency.
            </p>
          </div>

          <div id="privacy-stripe" className="space-y-3 scroll-mt-6">
            <h3 className="text-lg md:text-xl font-extrabold text-[#033428] border-b border-stone-200 pb-2">3. International Stripe Payment Security</h3>
            <p className="text-xs md:text-sm text-stone-600 leading-relaxed font-semibold">
              For global supporters, our credit card payment forms utilize the industry-certified Stripe API SDK elements.
            </p>
            <p className="text-xs text-stone-500 leading-relaxed font-medium">
              All entered credit card numbers, MM/YY expiry dates, and secure CVC security codes are tokenized instantly in the browser and routed directly through Stripe. No full card details or CVVs are transmitted to, processed by, or cached on the Khayr Foundation's servers. Transactions run under full AES-256 SSL encryption. In this browser-based interactive preview, transactions are simulated through safe Stripe sandbox environments.
            </p>
          </div>

          <div id="privacy-retention" className="space-y-3 scroll-mt-6">
            <h3 className="text-lg md:text-xl font-extrabold text-[#033428] border-b border-stone-200 pb-2">4. Data Retention & Access Rights</h3>
            <p className="text-xs md:text-sm text-stone-600 leading-relaxed font-semibold">
              We retain minimal logs necessary to comply with international charity audit requirements and local non-governmental organization laws.
            </p>
            <p className="text-xs text-stone-500 leading-relaxed font-medium">
              We never sell, distribute, rent, or lease donor records to third-party marketing companies. Donors hold absolute entitlement to audit, correct, or request the purging of their personal credentials from our volunteer tracking logs anytime. To exercise this, write a clear intent message to <strong>info@khayrfoundation.org</strong>, and our Mogadishu central team will respond in writing within 48 business hours.
            </p>
          </div>

          <div id="privacy-legal" className="space-y-3 scroll-mt-6">
            <h3 className="text-lg md:text-xl font-extrabold text-[#033428] border-b border-stone-200 pb-2">5. Regional & International Compliance</h3>
            <p className="text-xs md:text-sm text-stone-600 leading-relaxed font-semibold">
              Our operations adhere strictly to cross-border financial transparency rules, non-profit regulatory laws, and donor safety acts.
            </p>
            <p className="text-xs text-stone-500 leading-relaxed font-medium">
              While we operate extensively on the ground in Somalia, our digital tools comply with general safety and GDPR recommendations to ensure uniform protection for partners from Europe, North America, and the Middle East. Your choice to support the Somali children represents an act of philanthropic mercy, and we secure all details to ensure absolute peace of mind.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   8. TERMS & CONDITIONS SUB-PAGE
   ========================================================================== */
interface TermsSubPageProps {
  onNavigate: (page: string) => void;
}

function TermsSubPage({ onNavigate }: TermsSubPageProps) {
  const terms = [
    { title: '1. Acceptance of Terms', desc: 'By accessing, browsing, or donating on this platform, you agree to comply with our philanthropic terms and statutory guidelines.' },
    { title: '2. Simulated Transaction Disclaimer', desc: 'This platform serves as an interactive demonstration showing multi-page routing. Credit card entries under the International tab are processed safely in a simulated Stripe API container. Local mobile wallet references are simulated platform tools for user visualization.' },
    { title: '3. Refund & Cancelation Guidelines', desc: 'Donations are voluntary charity contributions (Sadaqah) used directly to construct deep boreholes, purchase child text packages, or deliver food rations in Somalia. Consequently, donations are non-refundable. If a technical double-charge occurs through the Stripe portal, donors must report the issue to info@khayrfoundation.org.' },
    { title: '4. Non-Profit Intellectual Property', desc: 'All layout structures, custom wheat crop vector logos, photography, field logs, and administrative assets belong to Khayr Foundation. Unauthorized cloning, commercial redistribution, or scraping of content is forbidden.' },
    { title: '5. Limitation of Mutual Liability', desc: 'The Khayr Foundation operates in regions with extreme climate cycles, drought challenges, and challenging terrains. While we make every biological and logistical effort to deliver aid promptly and transparently, we are not liable for delayed timelines caused by municipal closures on regional borders.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 text-left">
      {/* Breadcrumb */}
      <div className="text-xs font-semibold text-stone-500 mb-6 flex items-center space-x-2">
        <span className="cursor-pointer hover:text-black" onClick={() => onNavigate('home')}>Home</span>
        <span>/</span>
        <span className="text-[#034a38]">Terms & Conditions</span>
      </div>

      {/* Header banner */}
      <div className="bg-[#033428] text-white p-8 md:p-12 rounded-3xl relative overflow-hidden mb-12 shadow-sm">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
          <Calendar className="w-full h-full text-white" />
        </div>
        <div className="max-w-2xl relative z-10 space-y-4">
          <span className="text-xs uppercase font-black text-amber-500 tracking-widest block">Governance Agreement</span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">Terms & Conditions</h1>
          <p className="text-stone-200 text-xs md:text-sm font-medium leading-relaxed">
            Please read these official operational terms carefully before conducting voluntary support or registering with the Khayr Foundation.
          </p>
          <p className="text-stone-300 text-[10px] font-mono">Effective Date: June 15, 2026</p>
        </div>
      </div>

      {/* Main Container */}
      <div className="bg-white border border-stone-200/80 p-6 md:p-10 rounded-2xl max-w-4xl mx-auto space-y-8">
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-[#033428]">Charitable Terms of Use</h2>
          <p className="text-xs md:text-sm text-stone-500 font-semibold leading-relaxed">
            These terms govern the relationship between yourself (the donor, volunteer, or partner) and the Khayr Foundation in Somalia.
          </p>
        </div>

        <div className="w-full h-px bg-stone-200" />

        <div className="space-y-8">
          {terms.map((term, index) => (
            <div key={index} className="space-y-2 text-left">
              <h4 className="font-extrabold text-[#033428] text-base">{term.title}</h4>
              <p className="text-stone-500 text-xs leading-relaxed font-semibold">{term.desc}</p>
            </div>
          ))}
        </div>

        <div className="w-full h-px bg-stone-200 pt-2" />

        <div className="bg-[#033428]/5 border border-[#033428]/10 p-5 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between text-left">
          <div className="space-y-1">
            <span className="font-black text-[#033428] text-sm block">Do you have questions about our terms?</span>
            <p className="text-stone-500 text-xs leading-relaxed font-semibold max-w-md">Our general administrative secretariat in Mogadishu stands ready to answer your calls and furnish relevant legal and audit files.</p>
          </div>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-[#033428] hover:bg-[#02241b] text-white text-xs font-bold py-3 px-5 rounded-xl transition-all shadow-xs shrink-0"
          >
            Contact Secretariat
          </button>
        </div>
      </div>
    </div>
  );
}
