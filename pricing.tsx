'use client';

import React from 'react';
import { Check } from 'lucide-react';

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-[#F8FAFC] dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold mb-4 uppercase tracking-wider">
            Pricing
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-text dark:text-white mb-6 font-heading">
            Always Free, Always Beautiful
          </h2>
          <p className="text-lg text-text-muted dark:text-gray-400">
            Enjoy full routine and habit tracking features. No credit card required.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="bg-white dark:bg-slate-800 rounded-[32px] p-8 md:p-12 border border-border dark:border-white/10 shadow-2xl max-w-lg w-full flex flex-col relative overflow-hidden group hover:border-primary/20 dark:hover:border-primary/30 transition-all duration-300">
            <div className="absolute top-0 right-0 bg-primary/10 text-primary px-4 py-1.5 rounded-bl-2xl font-bold text-xs uppercase tracking-wider">
              Free Plan
            </div>
            
            <h3 className="text-3xl font-bold text-text dark:text-white mb-2 font-heading">Starter</h3>
            <p className="text-text-muted dark:text-gray-400 text-sm mb-6">Everything you need to build better daily routines.</p>
            
            <div className="mb-8 flex items-baseline gap-1">
              <span className="text-5xl font-extrabold text-text dark:text-white">$0</span>
              <span className="text-text-muted dark:text-gray-400 font-semibold text-lg">/forever</span>
            </div>
            
            <button 
              onClick={() => {
                document.getElementById('create-routine')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full bg-gradient-to-r from-primary to-secondary text-white rounded-2xl py-4 font-semibold text-lg hover:shadow-lg hover:opacity-95 transition-all mb-8 cursor-pointer active:scale-95"
            >
              Get Started Now
            </button>
            
            <div className="flex-1">
              <ul className="space-y-4 text-left">
                {[
                  'Create custom daily routines',
                  'Interactive progress dashboard',
                  'Dynamic weekly completion charts',
                  'Smart routine reminders & settings',
                  'Adaptive Dark Mode theme support',
                  'Full local storage backup & restore'
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-text dark:text-gray-300">
                    <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-success font-bold" strokeWidth={3} />
                    </div>
                    <span className="font-medium text-sm md:text-base">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
