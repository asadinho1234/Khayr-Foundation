/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Heart, ShieldCheck, CreditCard, Award, Download, Copy, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DonationRecord } from '../types';

interface DonateModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCampaign?: string;
  onAddDonation: (donation: DonationRecord) => void;
}

export default function DonateModal({ isOpen, onClose, initialCampaign = 'general', onAddDonation }: DonateModalProps) {
  const [step, setStep] = useState(1);
  const [currency, setCurrency] = useState<'USD' | 'PKR'>('PKR');
  const [campaign, setCampaign] = useState(initialCampaign);
  const [presetAmount, setPresetAmount] = useState<number | 'custom'>(5000);
  const [customAmount, setCustomAmount] = useState<string>('');

  // Donor Details
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // Payment Details
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [finalRecord, setFinalRecord] = useState<DonationRecord | null>(null);

  const presetsPKR = [1000, 3000, 5000, 10000, 25000, 50000];
  const presetsUSD = [10, 25, 50, 100, 250, 500];

  const pkrEquivalents: Record<number, string> = {
    1000: 'Provides clean drinking water for a family for a month',
    3000: 'Funds education kits & school uniforms for two children',
    5000: 'Ensures support with a monthly food pack for a family of 5',
    10000: 'Sponsors full healthcare checkups and medicines for a local village block',
    25000: 'Installs a clean water handpump in a remote rural village',
    50000: 'Sponsors training and sewing machines for 5 women to start business'
  };

  const usdEquivalents: Record<number, string> = {
    10: 'Provides a hot-cooked nutritious lunch for 5 orphaned children',
    25: 'Sponsors school supplies, bag, and notebooks for 1 student for a semester',
    50: 'Feeds a family in crisis for 30 full days with essential rations',
    100: 'Provides full pediatric vaccine packs and primary healthcare audits for 10 kids',
    250: 'Installs a vital hand water pump in a drought-affected locale',
    500: 'Funds startup grants for 5 micro-businesses for destitute widows'
  };

  const currentAmount = presetAmount === 'custom' ? Number(customAmount) : presetAmount;
  const currentExplanation = currency === 'PKR' 
    ? (pkrEquivalents[currentAmount] || 'Empower lives with primary relief') 
    : (usdEquivalents[currentAmount] || 'Empower lives with primary relief');

  const handlesCampaignChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCampaign(e.target.value);
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (presetAmount === 'custom' && (!customAmount || Number(customAmount) <= 0)) {
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!name || !email) {
        return;
      }
      setStep(3);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardNumber || !expiry || !cvc) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const donationAmount = presetAmount === 'custom' ? Number(customAmount) : presetAmount;
      const refNumber = 'KHYR-' + Math.random().toString(36).substring(2, 10).toUpperCase();
      
      const record: DonationRecord = {
        id: Math.random().toString(),
        donorName: name,
        amount: donationAmount,
        currency: currency,
        campaign: campaign === 'general' ? 'General Assistance' : campaign === 'food' ? 'Food Distribution' : campaign === 'education' ? 'Education Support' : 'Healthcare Services',
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        referenceNumber: refNumber
      };

      onAddDonation(record);
      setFinalRecord(record);
      setIsSubmitting(false);
      setStep(4);
    }, 1800);
  };

  const handleCopyRef = () => {
    if (finalRecord) {
      navigator.clipboard.writeText(finalRecord.referenceNumber);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="relative w-full max-w-2xl bg-stone-50 rounded-2xl shadow-2xl overflow-hidden text-neutral-800 my-8"
        id="donation-modal"
      >
        {/* Header */}
        <div className="bg-[#033428] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Heart className="w-5 h-5 text-[#d97706] fill-[#d97706]" />
            <span className="font-semibold text-lg">Support KHAyr Foundation</span>
          </div>
          <button 
            type="button"
            onClick={onClose} 
            className="p-1 hover:bg-white/10 rounded-full transition-colors text-white"
            id="close-donate-modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        {step < 4 && (
          <div className="bg-emerald-50/50 border-b border-emerald-100 flex items-center justify-between px-6 py-3 text-xs font-semibold text-emerald-800">
            <div className="flex items-center space-x-2">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-[#033428] text-white' : 'bg-stone-200 text-stone-600'}`}>1</span>
              <span>Amount</span>
            </div>
            <div className="h-[1px] bg-emerald-200 flex-1 mx-3" />
            <div className="flex items-center space-x-2">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-[#033428] text-white' : 'bg-stone-200 text-stone-600'}`}>2</span>
              <span>Details</span>
            </div>
            <div className="h-[1px] bg-emerald-200 flex-1 mx-3" />
            <div className="flex items-center space-x-2">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-[#033428] text-white' : 'bg-stone-200 text-stone-600'}`}>3</span>
              <span>Payment</span>
            </div>
          </div>
        )}

        {/* Content Area */}
        <div className="p-6 md:p-8 max-h-[75vh] overflow-y-auto">
          <AnimatePresence mode="wait">
            {/* STEP 1: Select Amount and Campaign */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Select Campaign</label>
                  <select 
                    value={campaign} 
                    onChange={handlesCampaignChange}
                    className="w-full bg-white border border-stone-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-[#034a38] focus:border-transparent outline-none transition-all text-sm font-medium"
                  >
                    <option value="general">General Assistance Fund (Where relief is needed most)</option>
                    <option value="food">Ration Bags Campaign (Food Security)</option>
                    <option value="education">School Support Program (Education)</option>
                    <option value="healthcare">Mobile Health Clinics (Healthcare Access)</option>
                  </select>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-stone-700">Select Amount</label>
                    <div className="flex items-center bg-stone-200 rounded-lg p-0.5 text-xs font-semibold">
                      <button 
                        type="button"
                        onClick={() => { setCurrency('PKR'); setPresetAmount(5000); }}
                        className={`px-3 py-1 rounded-md transition-colors ${currency === 'PKR' ? 'bg-[#033428] text-white' : 'text-stone-600'}`}
                      >
                        PKR (Rs.)
                      </button>
                      <button 
                        type="button"
                        onClick={() => { setCurrency('USD'); setPresetAmount(50); }}
                        className={`px-3 py-1 rounded-md transition-colors ${currency === 'USD' ? 'bg-[#033428] text-white' : 'text-stone-600'}`}
                      >
                        USD ($)
                      </button>
                    </div>
                  </div>

                  {/* Presets Grid */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {(currency === 'PKR' ? presetsPKR : presetsUSD).map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setPresetAmount(val)}
                        className={`py-3 px-4 border rounded-xl font-bold text-center transition-all ${
                          presetAmount === val 
                            ? 'border-[#033428] bg-emerald-50 text-[#033428] shadow-xs' 
                            : 'border-stone-300 bg-white hover:bg-stone-50'
                        }`}
                      >
                        {currency === 'PKR' ? `Rs. ${val.toLocaleString()}` : `$${val}`}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setPresetAmount('custom')}
                      className={`py-3 px-4 border rounded-xl font-bold text-center transition-all col-span-3 ${
                        presetAmount === 'custom' 
                          ? 'border-[#033428] bg-emerald-50 text-[#033428]' 
                          : 'border-stone-300 bg-white hover:bg-stone-50'
                      }`}
                    >
                      Custom Amount
                    </button>
                  </div>

                  {presetAmount === 'custom' && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="relative rounded-lg shadow-xs mb-4"
                    >
                      <span className="absolute inset-y-0 left-0 flex items-center pl-4 font-semibold text-stone-500">
                        {currency === 'PKR' ? 'Rs.' : '$'}
                      </span>
                      <input 
                        type="number" 
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        placeholder="Enter custom donation amount"
                        className="w-full bg-white border border-stone-300 rounded-lg pl-12 pr-4 py-3 focus:ring-2 focus:ring-[#034a38] focus:border-transparent outline-none transition-all font-bold text-lg"
                      />
                    </motion.div>
                  )}

                  {/* Description Box */}
                  {currentAmount > 0 && (
                    <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg text-amber-900 text-sm flex items-start space-x-3">
                      <Heart className="w-5 h-5 text-amber-500 shrink-0 mt-0.5 fill-amber-500/10" />
                      <div>
                        <span className="font-semibold block mb-0.5">Your Impact:</span>
                        <span>{currentExplanation}</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleNextStep}
                    disabled={presetAmount === 'custom' && (!customAmount || Number(customAmount) <= 0)}
                    className="w-full bg-[#033428] hover:bg-[#02241b] text-white font-bold py-3.5 rounded-xl transition-all shadow-md focus:outline-none flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span>Continue to Donor Details</span>
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: Donor Details */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center pb-2">
                  <h3 className="font-semibold text-stone-700">Tell Us About Yourself</h3>
                  <p className="text-xs text-stone-500">Your details help us send you tax exemption receipts and updates.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Full Name *</label>
                    <input 
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Zainab Ahmed"
                      className="w-full bg-white border border-stone-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-[#034a38] focus:border-transparent outline-none transition-all text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Email Address *</label>
                    <input 
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g., zainab@example.com"
                      className="w-full bg-white border border-stone-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-[#034a38] focus:border-transparent outline-none transition-all text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Phone Number (Optional)</label>
                    <input 
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g., +92 300 1234567"
                      className="w-full bg-white border border-stone-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-[#034a38] focus:border-transparent outline-none transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="w-1/3 border border-stone-300 hover:bg-stone-100 text-stone-700 font-bold py-3 rounded-xl transition-all"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleNextStep}
                    disabled={!name || !email}
                    className="w-2/3 bg-[#033428] hover:bg-[#02241b] text-white font-bold py-3 rounded-xl transition-all disabled:opacity-50"
                  >
                    Continue to Payment
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Payment */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <form onSubmit={handleSubmitPayment} className="space-y-6">
                  <div className="bg-stone-100 p-4 rounded-xl flex justify-between items-center text-sm mb-4">
                    <div>
                      <span className="text-stone-500 block">Total Donation</span>
                      <span className="font-bold text-[#033428] text-lg">
                        {currency === 'PKR' ? `Rs. ${currentAmount.toLocaleString()}` : `$${currentAmount}`}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-stone-500 block">Campaign</span>
                      <span className="font-semibold text-stone-700 capitalize">{campaign} Fund</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-1">Card Number *</label>
                      <div className="relative">
                        <input 
                          type="text"
                          required
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                          placeholder="4111 2222 3333 4444"
                          maxLength={19}
                          className="w-full bg-white border border-stone-300 rounded-lg pl-4 pr-10 py-2.5 focus:ring-2 focus:ring-[#034a38] focus:border-transparent outline-none transition-all text-sm font-medium"
                        />
                        <CreditCard className="w-5 h-5 text-stone-400 absolute right-3 inset-y-0 my-auto" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-1">Expiry Date *</label>
                        <input 
                          type="text"
                          required
                          value={expiry}
                          onChange={(e) => setExpiry(e.target.value.replace(/\s?/g, '').replace(/(\d{2})/g, '$1/').replace(/\/$/, '').trim())}
                          placeholder="MM/YY"
                          maxLength={5}
                          className="w-full bg-white border border-stone-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-[#034a38] focus:border-transparent outline-none transition-all text-sm font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-stone-700 mb-1">CVV/CVC *</label>
                        <input 
                          type="password"
                          required
                          value={cvc}
                          onChange={(e) => setCvc(e.target.value.replace(/\D/g, ''))}
                          placeholder="123"
                          maxLength={3}
                          className="w-full bg-white border border-stone-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-[#034a38] focus:border-transparent outline-none transition-all text-sm font-medium"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-xs text-stone-500 py-1 bg-emerald-50/50 border border-emerald-100 rounded-lg px-3">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Secure 256-bit SSL encrypted connection. All simulated transactions are fully secure.</span>
                  </div>

                  <div className="flex space-x-3 pt-2">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      disabled={isSubmitting}
                      className="w-1/3 border border-stone-300 hover:bg-stone-100 text-stone-700 font-bold py-3 rounded-xl transition-all disabled:opacity-50"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting || !cardNumber || !expiry || !cvc}
                      className="w-2/3 bg-[#d97706] hover:bg-[#b45309] text-white font-bold py-3 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <Heart className="w-4 h-4 fill-white" />
                          <span>Donate {currency === 'PKR' ? `Rs. ${currentAmount.toLocaleString()}` : `$${currentAmount}`}</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* STEP 4: Success, Certificate, & Receipt */}
            {step === 4 && finalRecord && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6 pt-2"
              >
                <div className="flex justify-center flex-col items-center">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-4 animate-bounce">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h2 className="text-2xl font-bold text-neutral-900">May Allah Reward You!</h2>
                  <p className="text-sm text-stone-600 mt-1 max-w-md mx-auto">
                    Thank you, <strong className="text-neutral-900">{finalRecord.donorName}</strong>, your generous contribution of{' '}
                    <strong className="text-emerald-800">
                      {finalRecord.currency === 'PKR' ? `Rs. ${finalRecord.amount.toLocaleString()}` : `$${finalRecord.amount}`}
                    </strong>{' '}
                    was recorded successfully. We appreciate your kindness.
                  </p>
                </div>

                {/* Simulated Certificate of Appreciation (Printable) */}
                <div 
                  className="border-8 border-[#033428] p-6 max-w-md mx-auto bg-stone-50 text-neutral-800 shadow-md rounded-lg relative overflow-hidden"
                  style={{ backgroundImage: 'radial-gradient(circle, #fafaf9 60%, #f5f5f4 100%)' }}
                  id="donation-certificate"
                >
                  <div className="absolute top-2 right-2 opacity-5">
                    <Award className="w-48 h-48 text-[#033428]" />
                  </div>
                  <div className="border border-stone-200 p-4 space-y-4">
                    <div className="text-center">
                      <span className="text-[#034a38] tracking-widest font-bold text-xs uppercase block">Certificate of Appreciation</span>
                      <h4 className="text-[#d97706] font-serif italic text-lg font-bold">KHAyr Foundation</h4>
                    </div>

                    <p className="text-[11px] text-stone-600 italic">This certificate is proudly awarded to</p>
                    <p className="text-lg font-bold border-b border-stone-300 pb-1 text-[#033428] max-w-xs mx-auto">{finalRecord.donorName}</p>

                    <p className="text-xs text-stone-700 leading-relaxed px-2">
                       We deeply salute your vital support in donating{' '}
                      <strong>{finalRecord.currency === 'PKR' ? `Rs. ${finalRecord.amount.toLocaleString()}` : `$${finalRecord.amount}`}</strong>{' '}
                      towards the <strong>{finalRecord.campaign}</strong> initiative. In bringing hope, you elevate our entire community.
                    </p>

                    <div className="flex justify-between items-end pt-4 px-2 text-[10px] text-stone-500">
                      <div className="text-left">
                        <span className="block border-t border-stone-300 pt-1 font-semibold">Verification Code</span>
                        <span>{finalRecord.referenceNumber}</span>
                      </div>
                      <div className="text-right">
                        <span className="block border-t border-stone-300 pt-1 font-semibold">Issued Date</span>
                        <span>{finalRecord.date}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Receipt Details Table */}
                <div className="bg-stone-100 rounded-xl p-4 text-xs max-w-md mx-auto text-left space-y-2 border border-stone-200">
                  <div className="flex justify-between border-b border-stone-200 pb-2">
                    <span className="text-stone-500">Transaction Status:</span>
                    <span className="text-emerald-700 font-bold flex items-center"><ShieldCheck className="w-3 h-3 mr-1" /> Approved</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Receipt Ref:</span>
                    <button 
                      type="button"
                      onClick={handleCopyRef} 
                      className="text-stone-700 font-mono font-bold flex items-center hover:text-orange-600"
                      title="Copy reference"
                    >
                      {finalRecord.referenceNumber} <Copy className="w-3 h-3 ml-1" />
                    </button>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Date & Time:</span>
                    <span className="font-medium text-stone-800">{finalRecord.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Allocation:</span>
                    <span className="font-semibold text-stone-800">{finalRecord.campaign}</span>
                  </div>
                </div>

                <div className="flex space-x-3 justify-center max-w-md mx-auto pt-2">
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="flex-1 bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-2.5 px-4 rounded-xl transition-all flex items-center justify-center space-x-2 text-sm"
                  >
                    <Download className="w-4 h-4" />
                    <span>Print Receipt</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      setStep(1);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setCardNumber('');
                      setExpiry('');
                      setCvc('');
                    }}
                    className="flex-1 border border-stone-300 hover:bg-stone-100 text-stone-700 font-bold py-2.5 px-4 rounded-xl transition-all text-sm"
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
