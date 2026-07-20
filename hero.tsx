'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Sparkles } from 'lucide-react';

export default function Hero() {
  const [showDemo, setShowDemo] = useState(false);
  const [demoStep, setDemoStep] = useState(1);

  return (
    <section
      id="hero"
      className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#3B82F6] via-[#7C3AED] to-[#A855F7] pt-20"
    >
      {/* Blurred Decorative Circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center w-full">
        {/* Text Content */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
          }}
          className="text-left space-y-8 py-12 lg:py-0"
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/20 text-sm font-medium shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-yellow-300" />
            ✨ #1 Routine Tracking App
          </motion.div>

          <motion.h1
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold font-heading leading-tight text-white tracking-tight"
          >
            Organize Your Entire Day Beautifully
          </motion.h1>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="text-lg md:text-xl text-white/80 max-w-2xl font-medium"
          >
            Track habits, routines, schedules and productivity from one beautiful workspace.
          </motion.p>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="flex flex-wrap gap-4 items-center"
          >
            <button 
              onClick={() => {
                document.getElementById('create-routine')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white text-primary font-semibold rounded-full px-8 py-4 hover:shadow-xl hover:scale-105 active:scale-95 transition duration-300 text-lg cursor-pointer"
            >
              Start Free
            </button>
            <button 
              onClick={() => setShowDemo(true)}
              className="flex items-center gap-2 border-2 border-white/40 text-white font-semibold rounded-full px-8 py-4 hover:bg-white/10 active:scale-95 transition duration-300 text-lg group cursor-pointer"
            >
              <Play className="w-5 h-5 group-hover:text-yellow-300 transition" />
              Watch Demo
            </button>
          </motion.div>
        </motion.div>

        {/* Demo Walkthrough Modal */}
        <AnimatePresence>
          {showDemo && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#0F172A]/85 backdrop-blur-md z-[9999] flex items-center justify-center p-4"
            >
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-white rounded-[32px] overflow-hidden max-w-2xl w-full shadow-2xl border border-white/10 flex flex-col p-6 text-gray-900 relative"
              >
                <button 
                  onClick={() => setShowDemo(false)}
                  className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xl font-bold focus:outline-none"
                >
                  ×
                </button>
                <div className="text-center mb-6">
                  <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full uppercase">Interactive Tour</span>
                  <h3 className="text-2xl font-bold font-heading mt-2">See how RoutineFlow works</h3>
                </div>
                
                {/* Simulated App Walkthrough */}
                <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 flex flex-col items-center">
                  <div className="flex gap-3 mb-6">
                    {[
                      { step: 1, label: 'Create' },
                      { step: 2, label: 'Track' },
                      { step: 3, label: 'Analyze' }
                    ].map((s) => (
                      <div 
                        key={s.step} 
                        onClick={() => setDemoStep(s.step)}
                        className={`px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-all ${
                          demoStep === s.step 
                            ? 'bg-primary text-white shadow-md' 
                            : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
                        }`}
                      >
                        {s.step}. {s.label}
                      </div>
                    ))}
                  </div>

                  <div className="min-h-[220px] w-full flex flex-col items-center justify-center text-center px-4">
                    {demoStep === 1 && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                      >
                        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto text-2xl">
                          ✍️
                        </div>
                        <h4 className="text-lg font-bold">1. Build custom routines</h4>
                        <p className="text-gray-500 text-sm max-w-md mx-auto">
                          Specify name, repeats, times, priorities, custom icons and colors for your perfect routines. Let the app send smart, timely notifications.
                        </p>
                      </motion.div>
                    )}
                    {demoStep === 2 && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                      >
                        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto text-2xl">
                          ✅
                        </div>
                        <h4 className="text-lg font-bold">2. Check off tasks in real-time</h4>
                        <p className="text-gray-500 text-sm max-w-md mx-auto">
                          Keep your streaks alive. Tick tasks directly on your dashboard. Toggling completion instantly triggers beautiful animations and progress updates.
                        </p>
                      </motion.div>
                    )}
                    {demoStep === 3 && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                      >
                        <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto text-2xl">
                          📈
                        </div>
                        <h4 className="text-lg font-bold">3. Gain insights from charts</h4>
                        <p className="text-gray-500 text-sm max-w-md mx-auto">
                          Watch your daily completion scores and streaks grow. View trends on weekly graphs and monthly calendars to form long-lasting, positive habits.
                        </p>
                      </motion.div>
                    )}
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-6">
                  {demoStep < 3 ? (
                    <button 
                      onClick={() => setDemoStep(prev => prev + 1)}
                      className="bg-primary text-white font-semibold rounded-xl px-5 py-2.5 hover:bg-primary-dark transition cursor-pointer"
                    >
                      Next Step
                    </button>
                  ) : (
                    <button 
                      onClick={() => {
                        setShowDemo(false);
                        document.getElementById('create-routine')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl px-6 py-2.5 hover:shadow-lg transition cursor-pointer"
                    >
                      Try It Free
                    </button>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Elements (Right Side / Background) */}
        <div className="relative hidden lg:block h-[500px] w-full">
          {/* Card 1 */}
          <div
            className="absolute top-10 left-10 animate-float bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-4 flex items-center gap-4 z-20 border border-white/40"
            style={{ animationDelay: '0s' }}
          >
            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-2xl">
              🏃
            </div>
            <div>
              <h4 className="font-bold text-gray-900">Morning Run</h4>
              <p className="text-sm text-gray-500 font-medium">6:30 AM</p>
            </div>
          </div>

          {/* Card 2 */}
          <div
            className="absolute top-1/2 right-10 -translate-y-1/2 animate-float bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-6 flex flex-col items-center gap-2 z-10 border border-white/40"
            style={{ animationDelay: '2s' }}
          >
            <div className="relative w-24 h-24 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-gray-200"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-primary"
                  strokeWidth="3.5"
                  strokeDasharray="78, 100"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <span className="absolute font-bold text-xl text-gray-800">78%</span>
            </div>
            <span className="text-sm font-semibold text-gray-600">Daily Goal</span>
          </div>

          {/* Card 3 */}
          <div
            className="absolute bottom-16 left-24 animate-float bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-4 flex items-center gap-3 z-30 border border-white/40"
            style={{ animationDelay: '4s' }}
          >
            <div className="text-3xl">🔥</div>
            <div>
              <h4 className="font-bold text-gray-900 text-lg">12 Day Streak</h4>
              <p className="text-sm text-gray-500 font-medium">Keep it up!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave SVG */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-0">
        <svg
          className="relative block w-full h-[60px] md:h-[100px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.2,192.39,103.27,240.23,90.87,282.88,71.21,321.39,56.44Z"
            className="fill-slate-50"
          ></path>
        </svg>
      </div>
    </section>
  );
}
