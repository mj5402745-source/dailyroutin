'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useRoutines } from './routine-context';
import { 
  Check, 
  ChevronDown, 
  Activity, 
  Book, 
  Coffee, 
  Dumbbell, 
  Music, 
  Star,
  ArrowLeft,
  Bell
} from 'lucide-react';

const AnimatedWrapper = ({ children, direction, delay = 0 }: { children: React.ReactNode, direction: 'slideRight' | 'slideLeft' | 'fadeUp', delay?: number }) => {
  const variants = {
    hidden: { 
      opacity: 0, 
      x: direction === 'slideRight' ? -50 : direction === 'slideLeft' ? 50 : 0,
      y: direction === 'fadeUp' ? 50 : 0
    },
    visible: { 
      opacity: 1, 
      x: 0, 
      y: 0,
      transition: { duration: 0.6, delay }
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
};

const iconMap: Record<string, any> = {
  Activity,
  Book,
  Coffee,
  Dumbbell,
  Music,
  Star
};

const icons = [
  { name: 'Activity', icon: Activity },
  { name: 'Book', icon: Book },
  { name: 'Coffee', icon: Coffee },
  { name: 'Dumbbell', icon: Dumbbell },
  { name: 'Music', icon: Music },
  { name: 'Star', icon: Star }
];

const colors = ['#3B82F6', '#7C3AED', '#22C55E', '#EAB308', '#F97316', '#EC4899'];

export default function CreateRoutine() {
  const { formDraft, setFormDraft, addRoutine, showToast } = useRoutines();

  const handleSave = () => {
    if (!formDraft.name.trim()) {
      showToast('Please enter a routine name.');
      return;
    }
    addRoutine(formDraft);
    // Reset form draft
    setFormDraft({
      name: '',
      category: 'Health & Fitness',
      color: '#3B82F6',
      icon: 'Activity',
      repeat: 'Daily',
      reminder: false,
      priority: 'High',
      time: '06:30 AM',
    });
  };

  const PreviewIcon = iconMap[formDraft.icon] || Activity;

  return (
    <section id="create-routine" className="py-24 bg-[#F8FAFC] dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-wider mb-4">
            CREATE ROUTINE
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 font-heading">
            Build Your Perfect Daily Routine
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Customize every detail of your routines with our intuitive builder.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column - Form */}
          <AnimatedWrapper direction="slideRight">
            <div className="bg-white dark:bg-slate-800 rounded-[24px] p-8 shadow-xl border border-border dark:border-white/10 relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <h3 className="font-bold text-xl text-gray-900 dark:text-white">Create Custom Routine</h3>
                <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-950 text-green-600 dark:text-green-400 flex items-center justify-center">
                  <Check size={14} strokeWidth={3} />
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Routine Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Morning Exercise" 
                    value={formDraft.name}
                    onChange={(e) => setFormDraft(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-border dark:border-white/10 bg-white dark:bg-slate-700 text-gray-950 dark:text-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
                  <div className="relative">
                    <select
                      value={formDraft.category}
                      onChange={(e) => setFormDraft(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-border dark:border-white/10 bg-white dark:bg-slate-700 text-gray-950 dark:text-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition outline-none appearance-none cursor-pointer"
                    >
                      <option>Health & Fitness</option>
                      <option>Mind & Soul</option>
                      <option>Work & Study</option>
                      <option>Chores & Tasks</option>
                      <option>Hobbies & Fun</option>
                    </select>
                    <ChevronDown size={20} className="text-gray-400 dark:text-gray-300 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Color</label>
                  <div className="flex flex-wrap gap-3">
                    {colors.map((color, i) => (
                      <div 
                        key={i} 
                        onClick={() => setFormDraft(prev => ({ ...prev, color }))}
                        className={`w-8 h-8 rounded-full cursor-pointer flex items-center justify-center transition hover:scale-110 active:scale-95 ${
                          formDraft.color === color ? 'ring-2 ring-offset-2 ring-primary scale-105' : ''
                        }`}
                        style={{ backgroundColor: color }}
                      >
                        {formDraft.color === color && <Check size={16} className="text-white" strokeWidth={3} />}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Icon</label>
                  <div className="grid grid-cols-6 gap-3">
                    {icons.map(({ name, icon: Icon }, i) => (
                      <div 
                        key={i} 
                        onClick={() => setFormDraft(prev => ({ ...prev, icon: name }))}
                        className={`aspect-square rounded-xl flex items-center justify-center cursor-pointer transition active:scale-95 ${
                          formDraft.icon === name 
                            ? 'bg-primary text-white shadow-md scale-105' 
                            : 'bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-650'
                        }`}
                      >
                        <Icon size={24} />
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Repeat</label>
                  <div className="flex flex-wrap gap-2">
                    {['Daily', 'Weekdays', 'Weekends', 'Custom'].map((opt) => (
                      <span 
                        key={opt}
                        onClick={() => setFormDraft(prev => ({ ...prev, repeat: opt }))}
                        className={`px-4 py-2 rounded-full text-sm font-medium cursor-pointer transition-all active:scale-95 ${
                          formDraft.repeat === opt 
                            ? 'bg-primary text-white shadow-sm' 
                            : 'bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                        }`}
                      >
                        {opt}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-b border-border dark:border-white/10 py-3">
                  <div className="flex flex-col gap-1 justify-center">
                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                      <Bell size={16} className="text-gray-400" /> Reminder Time
                    </label>
                    <input 
                      type="text" 
                      placeholder="06:30 AM" 
                      value={formDraft.time}
                      onChange={(e) => setFormDraft(prev => ({ ...prev, time: e.target.value }))}
                      className="px-3 py-1.5 rounded-lg border border-border dark:border-white/10 bg-white dark:bg-slate-700 text-gray-950 dark:text-white text-sm outline-none focus:border-primary"
                    />
                  </div>

                  <div className="flex items-center justify-between pl-4">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Enable Alert</label>
                    <div 
                      onClick={() => setFormDraft(prev => ({ ...prev, reminder: !prev.reminder }))}
                      className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors duration-200 ${
                        formDraft.reminder ? 'bg-primary' : 'bg-gray-300 dark:bg-slate-650'
                      }`}
                    >
                      <div 
                        className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-200 shadow ${
                          formDraft.reminder ? 'right-1' : 'left-1'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Priority</label>
                  <div className="flex gap-2">
                    {['High', 'Medium', 'Low'].map((pr) => (
                      <span 
                        key={pr}
                        onClick={() => setFormDraft(prev => ({ ...prev, priority: pr as any }))}
                        className={`px-4 py-2 rounded-full text-sm font-medium cursor-pointer transition-all border active:scale-95 ${
                          formDraft.priority === pr
                            ? pr === 'High' 
                              ? 'bg-rose-100 text-rose-700 border-rose-400 ring-2 ring-rose-400/20' 
                              : pr === 'Medium'
                                ? 'bg-amber-100 text-amber-700 border-amber-400 ring-2 ring-amber-400/20'
                                : 'bg-green-100 text-green-700 border-green-400 ring-2 ring-green-400/20'
                            : 'bg-gray-50 dark:bg-slate-700 border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-650'
                        }`}
                      >
                        {pr}
                      </span>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={handleSave}
                  className="w-full bg-gradient-to-r from-primary to-secondary text-white rounded-xl py-4 font-semibold text-lg hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all mt-4 cursor-pointer"
                >
                  Save Routine
                </button>
              </div>
            </div>
          </AnimatedWrapper>

          {/* Right column - Visual Preview */}
          <AnimatedWrapper direction="slideLeft">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-secondary/30 blur-3xl -z-10 rounded-full transform scale-90" />
              
              <div className="bg-white dark:bg-slate-800 rounded-[40px] p-3 shadow-2xl border border-border dark:border-white/10 max-w-[300px] mx-auto relative z-10">
                <div className="bg-[#F8FAFC] dark:bg-slate-900 rounded-[32px] p-5 min-h-[500px] flex flex-col relative overflow-hidden transition-colors">
                  
                  {/* Phone header */}
                  <div className="flex items-center justify-between mb-8 text-gray-800 dark:text-white">
                    <ArrowLeft size={20} />
                    <span className="font-semibold text-sm">Preview Routine</span>
                    <Check size={20} className="text-primary" />
                  </div>

                  {/* Phone screen content */}
                  <div className="flex flex-col items-center flex-1 mt-4">
                    {/* Floating Icon with selection color */}
                    <div 
                      className="w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-lg text-white transition-all duration-300"
                      style={{ backgroundColor: formDraft.color }}
                    >
                      <PreviewIcon size={32} />
                    </div>
                    
                    <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center max-w-full truncate px-2">
                      {formDraft.name || 'Morning Exercise'}
                    </h4>
                    
                    <div className="flex flex-wrap justify-center gap-2 mb-8">
                      <span className="px-3 py-1 bg-white dark:bg-slate-800 rounded-full text-xs font-semibold text-gray-600 dark:text-gray-300 shadow-sm border border-gray-100 dark:border-white/5">
                        {formDraft.repeat}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold shadow-sm border ${
                        formDraft.priority === 'High' 
                          ? 'bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 border-rose-100 dark:border-rose-900/30' 
                          : formDraft.priority === 'Medium'
                            ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-900/30'
                            : 'bg-green-50 dark:bg-green-950/20 text-green-600 dark:text-green-400 border-green-100 dark:border-green-900/30'
                      }`}>
                        {formDraft.priority} Priority
                      </span>
                      <span className="px-3 py-1 bg-blue-50 dark:bg-blue-950/20 rounded-full text-xs font-semibold text-blue-600 dark:text-blue-400 shadow-sm border border-blue-100 dark:border-blue-900/30">
                        {formDraft.time}
                      </span>
                    </div>

                    <div className="w-full bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-white/5 mt-auto">
                      <h5 className="text-[10px] font-bold text-gray-400 dark:text-gray-500 mb-3 uppercase tracking-wider">Preview Routine Settings</h5>
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between py-1 border-b border-gray-50 dark:border-white/5">
                          <span className="text-gray-400">Category:</span>
                          <span className="font-semibold text-gray-800 dark:text-white">{formDraft.category}</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span className="text-gray-400">Reminders:</span>
                          <span className="font-semibold text-gray-800 dark:text-white">
                            {formDraft.reminder ? `Enabled (${formDraft.time})` : 'Disabled'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-32 h-1 bg-gray-300 dark:bg-slate-700 rounded-full mx-auto mt-3" />
              </div>
            </div>
          </AnimatedWrapper>
        </div>
      </div>
    </section>
  );
}
