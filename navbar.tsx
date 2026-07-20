'use client';
import React, { useState, useEffect } from 'react';
import { CheckCircle2, Menu, X, LogOut, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRoutines } from './routine-context';

const NAV_LINKS = [
  { name: 'Home', href: '#hero' },
  { name: 'Features', href: '#features' },
  { name: 'Dashboard', href: '#dashboard' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const { isLoggedIn, logout, userEmail, setActiveDashboardTab } = useRoutines();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    if (href === '#dashboard') {
      setActiveDashboardTab('home');
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-lg'
          : 'bg-white/50 backdrop-blur-xl border-b border-white/20'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="#hero" className="flex items-center gap-2 z-50" onClick={() => handleNavClick('#hero')}>
            <CheckCircle2 className="w-8 h-8 text-primary" />
            <span className="text-2xl font-extrabold font-heading bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent tracking-tight">
              RoutineFlow
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-gray-600">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="hover:text-primary transition-colors animate-nav-link"
                onClick={() => handleNavClick(link.href)}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            {isLoggedIn ? (
              <>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                  <User className="w-4 h-4" />
                  <span className="max-w-[120px] truncate">{userEmail}</span>
                </div>
                <button
                  onClick={logout}
                  className="flex items-center gap-2 font-semibold text-gray-700 hover:text-danger transition cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <button className="font-semibold text-gray-700 hover:text-primary transition">
                  Login
                </button>
                <Link
                  href="#create-routine"
                  className="bg-gradient-to-r from-primary to-secondary text-white rounded-full px-6 py-2.5 font-semibold hover:shadow-lg hover:opacity-90 transition"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-gray-700 p-2 z-50 focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-b border-gray-200 absolute top-20 left-0 w-full"
          >
            <div className="px-4 py-6 space-y-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block text-lg font-medium text-gray-700 border-b border-gray-100 pb-2 hover:text-primary transition-colors"
                  onClick={() => handleNavClick(link.href)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 flex flex-col gap-4">
                {isLoggedIn ? (
                  <>
                    <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-primary/10 text-primary text-sm font-semibold">
                      <User className="w-4 h-4" />
                      <span>{userEmail}</span>
                    </div>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        logout();
                      }}
                      className="w-full flex items-center justify-center gap-2 font-semibold text-gray-700 border border-gray-200 rounded-xl py-3 hover:bg-gray-50 transition cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <button 
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full font-semibold text-gray-700 border border-gray-200 rounded-xl py-3 hover:bg-gray-50 transition"
                    >
                      Login
                    </button>
                    <Link
                      href="#create-routine"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full bg-gradient-to-r from-primary to-secondary text-white rounded-xl py-3 font-semibold text-center hover:opacity-90 transition block"
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
