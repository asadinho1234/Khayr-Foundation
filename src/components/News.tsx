/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, Tag, ArrowRight, X, Heart, Newspaper, HelpCircle, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { newsData } from '../data';
import { NewsArticle } from '../types';

interface NewsProps {
  onDonateClick: () => void;
  filterQuery: string;
}

export default function News({ onDonateClick, filterQuery }: NewsProps) {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  const filteredNews = newsData.filter(art => 
    art.title.toLowerCase().includes(filterQuery.toLowerCase()) ||
    art.category.toLowerCase().includes(filterQuery.toLowerCase()) ||
    art.summary.toLowerCase().includes(filterQuery.toLowerCase()) ||
    art.content.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <section id="news" className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="text-[#d97706] tracking-widest font-extrabold uppercase text-xs">Latest News</span>
          <h2 className="text-3xl md:text-4.5xl font-black text-[#033428] tracking-tight">
            Our <span className="text-[#d97706]">Recent</span> Chronicles
          </h2>
          <div className="w-16 h-1.5 bg-[#d97706]/40 rounded-full mx-auto" />
        </div>

        {/* News Grid */}
        {filteredNews.length === 0 ? (
          <div className="text-center py-12 bg-stone-50 rounded-2xl border border-stone-200">
            <Newspaper className="w-10 h-10 text-[#d97706] mx-auto opacity-40 mb-2" />
            <p className="text-stone-500 text-sm font-semibold">No news articles found matching your search query.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredNews.map((art, idx) => (
              <motion.article
                key={art.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-stone-50 rounded-2xl overflow-hidden border border-stone-200/50 hover:border-emerald-600/30 hover:shadow-lg transition-all duration-300 flex flex-col group text-left"
              >
                {/* News Image */}
                <div className="aspect-[16/10] overflow-hidden relative shrink-0">
                  <img 
                    src={art.image} 
                    alt={art.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-102.5 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#d97706] text-white font-extrabold text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-md shadow-xs">
                    {art.category}
                  </div>
                </div>

                {/* News Content */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    {/* Date stamp in gold */}
                    <div className="flex items-center space-x-2 text-stone-500 text-xs font-semibold mb-2">
                      <Calendar className="w-3.5 h-3.5 text-[#d97706]" />
                      <span>{art.date}</span>
                    </div>

                    <h3 className="text-stone-900 group-hover:text-[#034a38] font-bold text-base md:text-lg tracking-tight leading-snug transition-colors">
                      {art.title}
                    </h3>

                    <p className="text-stone-500 text-xs font-medium leading-relaxed mt-2.5 line-clamp-3">
                      {art.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedArticle(art)}
                    className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#d97706] hover:text-[#b45309] mt-5 group/btn"
                    id={`read-news-${art.id}`}
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* View All News Button centered */}
        <div className="text-center mt-12 sm:mt-16">
          <button
            onClick={() => {
              if (newsData.length > 0) {
                setSelectedArticle(newsData[0]); // fallback to show the latest big story
              }
            }}
            className="inline-flex bg-[#033428] hover:bg-[#02241b] text-white text-xs md:text-sm font-bold py-3 px-8 rounded-xl items-center space-x-2 transition-all shadow-md group"
            id="view-all-news"
          >
            <span>View All News</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Article Details Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-2xl bg-stone-50 rounded-2xl shadow-2xl overflow-hidden text-neutral-800 my-8 text-left"
            >
              {/* Cover Header */}
              <div className="relative h-56 md:h-64">
                <img 
                  src={selectedArticle.image} 
                  alt={selectedArticle.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40-transparent to-transparent" />
                
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="absolute top-4 right-4 p-1.5 bg-black/40 hover:bg-black/60 rounded-full text-white transition-all outline-none"
                  id="close-news-modal"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-6 md:left-8 right-6">
                  <div className="flex items-center space-x-3 text-stone-200 text-xs font-semibold mb-1">
                    <span className="bg-[#d97706] text-white text-[10px] uppercase font-black px-2 py-0.5 rounded-md">
                      {selectedArticle.category}
                    </span>
                    <span className="flex items-center"><Calendar className="w-3.5 h-3.5 mr-1 text-[#d97706]" /> {selectedArticle.date}</span>
                  </div>
                  <h3 className="text-xl md:text-3xl font-black text-white leading-tight">{selectedArticle.title}</h3>
                </div>
              </div>

              {/* content detail */}
              <div className="p-6 md:p-8 space-y-6">
                <div className="space-y-4 max-h-[50vh] overflow-y-auto text-stone-600 text-sm leading-relaxed pr-3 font-medium">
                  <p className="font-bold text-stone-855 text-base italic border-l-4 border-emerald-700 pl-4">
                    {selectedArticle.summary}
                  </p>
                  
                  {/* Split body copy paragraph structures */}
                  {selectedArticle.content.split('\n\n').map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                <div className="border-t border-stone-200 pt-5 flex flex-col sm:flex-row gap-4 items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs text-stone-500">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Published officially by KHAyr Media Office</span>
                  </div>
                  <div className="flex space-x-3 w-full sm:w-auto shrink-0">
                    <button
                      onClick={() => {
                        setSelectedArticle(null);
                        onDonateClick();
                      }}
                      className="flex-1 bg-[#033428] hover:bg-[#02241b] text-white py-2.5 px-5 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 shadow-sm"
                    >
                      <Heart className="w-4 h-4 text-[#d97706] fill-[#d97706]" />
                      <span>Support Relief Core</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(null)}
                      className="border border-stone-300 hover:bg-stone-100 text-stone-700 py-2.5 px-5 rounded-xl text-xs font-bold transition-all"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
