import React, { useState, useMemo } from 'react';
import { faqs } from '../data/supplementaryData';
import { FAQItem } from '../types';
import { 
  HelpCircle, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  BookOpen, 
  HelpCircle as QuestionIcon,
  MessageCircle,
  Hash
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeIdx, setActiveIdx] = useState<number | null>(0); // open first FAQ by default

  const filteredFaqs = useMemo(() => {
    if (!searchTerm.trim()) return faqs;
    const query = searchTerm.toLowerCase();
    return faqs.filter(faq => 
      faq.question.toLowerCase().includes(query) ||
      faq.answer.toLowerCase().includes(query) ||
      faq.category.toLowerCase().includes(query)
    );
  }, [searchTerm]);

  const toggleAccordion = (idx: number) => {
    if (activeIdx === idx) {
      setActiveIdx(null);
    } else {
      setActiveIdx(idx);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4" id="faq-container">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          Frequently Answered Queries
        </h1>
        <p className="text-base text-slate-600">
          Clear your core doubts regarding stream selections, board constraints, math prerequisites, and career flexibility after 10th grade.
        </p>
      </div>

      {/* FAQ Search Bar */}
      <div className="relative max-w-md mx-auto" id="faq-search-box">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          type="text"
          id="search-faq-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search questions (e.g. 'compulsory', 'change stream')..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 bg-slate-50/50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
        />
        {searchTerm && (
          <button 
            onClick={() => setSearchTerm('')} 
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-sm font-semibold"
          >
            Clear
          </button>
        )}
      </div>

      {/* FAQ Accordion List */}
      <div className="space-y-3.5" id="faq-accordion-list">
        {filteredFaqs.length === 0 ? (
          <div className="text-center bg-white border border-slate-150 rounded-2xl p-8" id="faq-empty-state">
            <p className="text-sm text-slate-500 font-semibold">No questions match your query. Try different keywords.</p>
          </div>
        ) : (
          filteredFaqs.map((faq, idx) => {
            const isOpen = activeIdx === idx;
            return (
              <div
                key={idx}
                id={`faq-item-${idx}`}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-3xs overflow-hidden transition-all"
              >
                {/* FAQ Header button */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full flex items-center justify-between text-left px-5 py-4.5 font-bold text-slate-800 hover:text-indigo-700 hover:bg-slate-50/55 transition-all text-sm sm:text-base cursor-pointer"
                >
                  <div className="flex gap-3 items-center">
                    <span className="text-3xs uppercase bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded border border-indigo-100 shrink-0 font-bold hidden sm:inline-block">
                      {faq.category}
                    </span>
                    <span>{faq.question}</span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 text-indigo-600 shrink-0 ml-3" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-slate-400 shrink-0 ml-3" />
                  )}
                </button>

                {/* FAQ Answer panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-50">
                        <div className="flex gap-2.5 items-start">
                          <MessageCircle className="h-4.5 w-4.5 text-indigo-500 shrink-0 mt-0.5" />
                          <span>{faq.answer}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </div>

      {/* Advisory Footer Note */}
      <div className="bg-indigo-50/30 p-6 rounded-3xl border border-indigo-100/50 text-center space-y-3" id="faq-extra-advisory">
        <HelpCircle className="h-7 w-7 text-indigo-600 mx-auto" />
        <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base">Have more specific career queries?</h3>
        <p className="text-xs text-slate-600 max-w-lg mx-auto leading-relaxed font-medium">
          Stream selection is a highly personal decision which depends heavily on your region, board regulations, financial plans, and coaching capabilities. We strongly advise speaking with school teachers, alumni, and verified advisors before locking your options.
        </p>
      </div>
    </div>
  );
}
