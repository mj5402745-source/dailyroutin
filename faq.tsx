'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What is RoutineFlow?',
    answer: 'RoutineFlow is a premium routine and habit tracking application that helps you organize your entire day beautifully. Track habits, routines, schedules, and productivity from one beautiful workspace.'
  },
  {
    question: 'Is RoutineFlow free to use?',
    answer: 'Yes! Our Starter plan is completely free and includes up to 5 routines, basic analytics, and daily reminders. Upgrade to Pro or Business for unlimited features.'
  },
  {
    question: 'Can I use RoutineFlow on multiple devices?',
    answer: 'Absolutely! RoutineFlow syncs seamlessly across all your devices. Access your routines from your phone, tablet, or desktop browser.'
  },
  {
    question: 'How does the streak tracking work?',
    answer: 'Every time you complete your daily routines, your streak counter increases. RoutineFlow tracks your longest streak, current streak, and provides visual heatmaps of your consistency.'
  },
  {
    question: 'Can I customize my routines?',
    answer: 'Yes! Our Custom Routine Builder lets you create personalized routines with custom icons, colors, categories, time settings, repeat patterns, reminders, and priority levels.'
  },
  {
    question: 'Is my data secure?',
    answer: 'Your privacy is our top priority. All data is encrypted end-to-end, stored securely in the cloud, and never shared with third parties. You can export or delete your data at any time.'
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold mb-4 uppercase tracking-wider">
            FAQ
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-text mb-6 font-['Plus_Jakarta_Sans']">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-text-muted">
            Everything you need to know about RoutineFlow.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white rounded-[20px] border border-border overflow-hidden"
            >
              <button
                onClick={() => toggleOpen(index)}
                className="flex justify-between items-center w-full px-6 py-5 text-left hover:text-primary transition-colors focus:outline-none"
              >
                <span className="font-semibold text-text text-lg">
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`w-5 h-5 text-text-muted transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180 text-primary' : ''
                  }`} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-6 pb-6 text-text-muted leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
