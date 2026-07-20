'use client';

import React, { useState } from 'react';
import { CheckCircle2, Mail, Globe, Link, MapPin, ArrowRight } from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert(`Subscribed with: ${email}`);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#111827] text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold font-['Plus_Jakarta_Sans']">RoutineFlow</span>
            </div>
            <p className="text-gray-400 mt-3 leading-relaxed">
              Organize your entire day beautifully. Track habits, routines, schedules, and productivity from one beautiful workspace.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {[Mail, Globe, Link, MapPin].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary transition flex items-center justify-center group"
                >
                  <Icon className="w-5 h-5 text-gray-300 group-hover:text-white transition" />
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm uppercase tracking-widest text-gray-400 font-semibold mb-6">
              Product
            </h3>
            <ul className="space-y-3">
              {['Features', 'Dashboard', 'Pricing', 'Analytics', 'Integrations'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-gray-300 hover:text-white transition block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm uppercase tracking-widest text-gray-400 font-semibold mb-6">
              Company
            </h3>
            <ul className="space-y-3">
              {['About Us', 'Blog', 'Careers', 'Press Kit', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-300 hover:text-white transition block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm uppercase tracking-widest text-gray-400 font-semibold mb-6">
              Stay Updated
            </h3>
            <p className="text-gray-400 mb-4">
              Get the latest updates and tips delivered to your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
              <div className="flex rounded-full overflow-hidden border border-white/20 focus-within:border-primary/50 transition-colors bg-white/5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="bg-transparent text-white placeholder-gray-400 px-4 py-3 flex-1 focus:outline-none w-full"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 transition flex items-center justify-center gap-2"
              >
                Subscribe <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} RoutineFlow. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((link) => (
              <a key={link} href="#" className="text-gray-500 text-sm hover:text-white transition">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
