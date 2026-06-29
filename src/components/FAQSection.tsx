import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq1',
    question: 'How do I register for VCL Season 2?',
    answer: 'VCL Season 2 is for individual player registration. Fill out the registration form on the "Register" page, make your Rs. 100 registration payment using the eSewa QR code, upload your receipt screenshot, submit the form, and then download your Registration PDF. Click the "Send Registration via WhatsApp" button to send the PDF directly to our organizer (+977 9826284784) for verification.'
  },
  {
    id: 'faq2',
    question: 'What is the registration fee and how do I pay?',
    answer: 'The registration fee is Rs. 100 Only. You can pay by scanning the eSewa QR Code displayed on our website, or manually transfer to eSewa number: 9702346350 (Account Holder: Ans Kumar Kushwaha). Make sure to take a screenshot of your payment confirmation as it is required to complete registration.'
  },
  {
    id: 'faq3',
    question: 'How does the individual draft system work?',
    answer: 'Once registrations close, all approved players will be entered into a draft pool. Captains will select balanced teams based on player playing roles (Batsman, Bowler, All-rounder, Wicketkeeper), batting hands, and bowling style to ensure matches are fully balanced and competitive.'
  },
  {
    id: 'faq4',
    question: 'What will I receive as part of my registration?',
    answer: 'Every registered player whose registration is approved will receive an official, customized premium VCL Season 2 jersey. You will also be eligible to play in all tournament matches, receive statistics tracking, and have professional match officiating.'
  },
  {
    id: 'faq5',
    question: 'Where and when will the matches take place?',
    answer: 'The venue and official tournament start date will be announced by our host Ansh Kushwaha very soon. Keep checking the homepage countdown timer and the "Announcements" section for official dates!'
  },
  {
    id: 'faq6',
    question: 'Can I register on behalf of a full team?',
    answer: 'No, this tournament registration is for individual players only. VCL Season 2 is designed as an individual entry draft tournament, giving everyone an equal opportunity to showcase their individual talent and build connections with other cricket enthusiasts.'
  }
];

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>('faq1');

  const toggleOpen = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-12 px-4 max-w-4xl mx-auto mt-6">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 mb-3">
          <HelpCircle className="w-4 h-4 text-amber-500" />
          <span className="text-xs font-bold tracking-wider uppercase text-amber-400 font-display">Got Questions?</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white font-display">
          FREQUENTLY ASKED <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-amber-500">QUESTIONS</span>
        </h2>
        <p className="text-sm text-slate-400 max-w-lg mx-auto mt-2 font-sans">
          Everything you need to know about Vishwa Cricket League (VCL) Season 2 registration, draft, and formats.
        </p>
      </div>

      <div className="space-y-4">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? 'bg-slate-900/80 border-amber-500/40 glow-gold'
                  : 'bg-slate-900/30 border-slate-800/80 hover:border-slate-700'
              }`}
            >
              <button
                onClick={() => toggleOpen(item.id)}
                className="w-full flex items-center justify-between p-5 text-left font-display text-white transition-colors cursor-pointer"
                id={`faq-toggle-${item.id}`}
              >
                <span className="font-semibold text-sm md:text-base pr-4 hover:text-amber-400 transition-colors">
                  {item.question}
                </span>
                {isOpen ? (
                  <ChevronUp className="w-5 h-5 text-amber-500 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                )}
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="p-5 pt-0 border-t border-slate-800/40 text-xs md:text-sm text-slate-300 leading-relaxed font-sans">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
