'use client';

import React, { useState, useEffect } from 'react';
import { AnimatedWrapper } from '@/components/animated-wrapper';
import { useRoutines } from './routine-context';
import { 
  Home, 
  Calendar, 
  BarChart3, 
  Settings, 
  User, 
  Bell, 
  ListTodo, 
  CheckCircle, 
  Flame, 
  Trophy, 
  Trash2, 
  Plus, 
  LogOut, 
  Activity, 
  Book, 
  Coffee, 
  Dumbbell, 
  Music, 
  Star,
  Check
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  AreaChart,
  Area
} from 'recharts';

const iconMap: Record<string, any> = {
  Activity,
  Book,
  Coffee,
  Dumbbell,
  Music,
  Star
};

export function DashboardPreview() {
  const { 
    routines, 
    toggleRoutineCompletion, 
    deleteRoutine, 
    activeDashboardTab, 
    setActiveDashboardTab,
    isDarkMode,
    toggleDarkMode,
    userEmail,
    logout,
    showToast
  } = useRoutines();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const totalTasks = routines.length;
  const completedTasks = routines.filter(r => r.completed).length;
  const completionScore = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const activeStreak = routines.some(r => r.completed) ? 1 : 0;

  // Render Sidebar
  const renderSidebar = () => {
    const navItems = [
      { id: 'home', name: 'Home', icon: Home },
      { id: 'calendar', name: 'Calendar', icon: Calendar },
      { id: 'analytics', name: 'Analytics', icon: BarChart3 },
      { id: 'settings', name: 'Settings', icon: Settings },
      { id: 'profile', name: 'Profile', icon: User }
    ];

    return (
      <div className="w-56 bg-white dark:bg-slate-800 border-r border-border dark:border-white/10 p-4 hidden md:flex flex-col justify-between transition-colors">
        <div className="flex flex-col gap-2">
          <div className="font-heading font-extrabold text-xl mb-6 text-gray-900 dark:text-white px-3 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-primary" />
            RoutineFlow
          </div>
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveDashboardTab(item.id)}
                  className={`flex items-center gap-3 py-2.5 px-3 rounded-xl font-medium text-sm transition-all text-left cursor-pointer focus:outline-none ${
                    activeDashboardTab === item.id
                      ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-blue-400'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700/50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        <button 
          onClick={logout}
          className="flex items-center gap-3 py-2.5 px-3 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-rose-50 dark:hover:bg-rose-950/20 hover:text-rose-600 dark:hover:text-rose-400 font-medium text-sm transition-all text-left cursor-pointer focus:outline-none"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    );
  };

  // 1. Home View
  const renderHomeView = () => {
    return (
      <div className="space-y-6">
        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-border dark:border-white/10 flex items-center gap-4 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary dark:text-blue-400">
              <ListTodo className="w-6 h-6" />
            </div>
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-xs font-semibold">Today's Tasks</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{totalTasks}</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-border dark:border-white/10 flex items-center gap-4 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-xs font-semibold">Completed</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{completedTasks}</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-border dark:border-white/10 flex items-center gap-4 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-xs font-semibold">Streak</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{activeStreak} {activeStreak === 1 ? 'day' : 'days'}</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-border dark:border-white/10 flex items-center gap-4 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-xs font-semibold">Score</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{completionScore}%</p>
            </div>
          </div>
        </div>

        {/* Content columns */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Circular Progress Circle */}
          <div className="lg:col-span-3 bg-white dark:bg-slate-800 rounded-2xl p-6 border border-border dark:border-white/10 flex flex-col items-center justify-center text-center transition-colors">
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6 self-start w-full text-left">Today's Progress</h4>
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" className="stroke-gray-100 dark:stroke-slate-700" strokeWidth="10" fill="none" />
                <circle 
                  cx="50" 
                  cy="50" 
                  r="40" 
                  className="stroke-primary transition-all duration-500" 
                  strokeWidth="10" 
                  fill="none" 
                  strokeLinecap="round" 
                  strokeDasharray="251.2" 
                  strokeDashoffset={251.2 - (251.2 * completionScore) / 100} 
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-extrabold text-gray-900 dark:text-white">{completionScore}%</span>
              </div>
            </div>
            <p className="mt-4 font-bold text-gray-900 dark:text-white text-lg">{completedTasks}/{totalTasks} Tasks</p>
            <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
              {totalTasks === 0 
                ? 'Create a routine below to see progress!' 
                : completionScore === 100 
                  ? 'Incredible! You completed all routines for today! 🎉' 
                  : 'Keep going! Check off routines to build your streak.'
              }
            </p>
          </div>

          {/* Schedule Checklist (Dynamic, removes hardcoded data) */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl p-6 border border-border dark:border-white/10 flex flex-col transition-colors min-h-[300px]">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-lg font-bold text-gray-900 dark:text-white">Today's Schedule</h4>
              {totalTasks > 0 && (
                <button 
                  onClick={() => {
                    document.getElementById('create-routine')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-primary hover:text-primary-dark font-semibold text-xs flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              )}
            </div>

            {totalTasks === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
                <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-slate-700 text-gray-400 dark:text-gray-500 flex items-center justify-center mb-4">
                  <ListTodo className="w-6 h-6" />
                </div>
                <h5 className="font-bold text-gray-800 dark:text-white text-sm">No Routines Active</h5>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-[200px] leading-relaxed">
                  Use the builder below to add routines to your daily schedule!
                </p>
              </div>
            ) : (
              <div className="space-y-4 overflow-y-auto max-h-[220px] pr-1">
                {routines.map((routine) => {
                  const RoutineIcon = iconMap[routine.icon] || Activity;
                  return (
                    <div 
                      key={routine.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-xl border border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-slate-700/30 hover:shadow-sm transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        {/* Interactive Checkbox */}
                        <div 
                          onClick={() => toggleRoutineCompletion(routine.id)}
                          className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center cursor-pointer transition-all duration-200 ${
                            routine.completed 
                              ? 'bg-success border-success text-white scale-95 shadow shadow-success/20' 
                              : 'border-gray-300 dark:border-slate-600 hover:border-primary text-transparent'
                          }`}
                        >
                          <Check size={14} strokeWidth={3} />
                        </div>

                        {/* Icon & Details */}
                        <div 
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0 shadow-sm"
                          style={{ backgroundColor: routine.color }}
                        >
                          <RoutineIcon size={16} />
                        </div>
                        <div>
                          <p className={`font-semibold text-xs text-gray-900 dark:text-white transition-all ${
                            routine.completed ? 'line-through text-gray-400 dark:text-gray-500' : ''
                          }`}>
                            {routine.name}
                          </p>
                          <p className="text-[10px] text-gray-400 dark:text-gray-500">{routine.time} • {routine.repeat}</p>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <button 
                        onClick={() => deleteRoutine(routine.id)}
                        className="text-gray-400 hover:text-danger p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // 2. Calendar View
  const renderCalendarView = () => {
    // Current date values
    const daysInMonth = 30;
    const offset = 2; // Start grid on Tuesday
    const todayNum = 20;

    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-border dark:border-white/10 transition-colors">
        <div className="flex justify-between items-center mb-6">
          <h4 className="text-lg font-bold text-gray-900 dark:text-white font-heading">July 2026</h4>
          <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full uppercase">Habit Calendar</span>
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-2 text-center text-xs">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
            <div key={d} className="font-bold text-gray-400 dark:text-gray-500 pb-2">{d}</div>
          ))}

          {/* Empty offset items */}
          {Array.from({ length: offset }).map((_, i) => (
            <div key={`offset-${i}`} className="aspect-square" />
          ))}

          {/* Month Days */}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const isToday = day === todayNum;
            const isCompletedToday = isToday && routines.some(r => r.completed);

            return (
              <div 
                key={day}
                className={`aspect-square rounded-xl border flex flex-col items-center justify-between p-1 transition-all ${
                  isToday 
                    ? 'border-primary bg-primary/5 dark:bg-primary/20 text-primary dark:text-blue-400 font-bold shadow-sm' 
                    : 'border-gray-50 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-slate-700/50 text-gray-800 dark:text-gray-300'
                }`}
              >
                <span className="text-[10px] self-start font-semibold">{day}</span>
                
                {/* Checkmark or dots for completion */}
                {isCompletedToday && (
                  <div className="w-5 h-5 rounded-full bg-success text-white flex items-center justify-center shadow shadow-success/20 animate-scale-in scale-90">
                    <Check size={10} strokeWidth={3} />
                  </div>
                )}
                
                {!isCompletedToday && isToday && routines.length > 0 && (
                  <div className="flex gap-0.5 justify-center mb-1">
                    {routines.map((r) => (
                      <span 
                        key={r.id}
                        className="w-1.5 h-1.5 rounded-full shadow-sm"
                        style={{ backgroundColor: r.color }}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-400 mt-4 text-center">
          Completed routines appear as checkmarks on the active calendar date.
        </p>
      </div>
    );
  };

  // 3. Analytics View
  const renderAnalyticsView = () => {
    const chartData = routines.map((r, idx) => ({
      name: r.name.substring(0, 8),
      completion: r.completed ? 100 : 0
    }));

    // Mock weekly activity for bar chart
    const weeklyData = [
      { name: 'Mon', completion: completedTasks > 0 ? 80 : 0 },
      { name: 'Tue', completion: completedTasks > 0 ? 60 : 0 },
      { name: 'Wed', completion: completedTasks > 0 ? 95 : 0 },
      { name: 'Thu', completion: completedTasks > 0 ? 40 : 0 },
      { name: 'Fri', completion: completedTasks > 0 ? 75 : 0 },
      { name: 'Sat', completion: completedTasks > 0 ? 90 : 0 },
      { name: 'Sun', completion: completionScore },
    ];

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Weekly activity chart */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-border dark:border-white/10 transition-colors">
            <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Weekly Completion Rates (%)</h4>
            <div className="h-44 w-full">
              {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                    <XAxis dataKey="name" tick={{ fill: '#9CA3AF', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 100]} tick={{ fill: '#9CA3AF', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', background: '#1F2937', color: '#FFF', fontSize: 11 }} />
                    <Bar dataKey="completion" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={16} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Routine completion progression chart */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-border dark:border-white/10 transition-colors">
            <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Routine Tracker Progress</h4>
            {totalTasks === 0 ? (
              <div className="h-44 flex items-center justify-center text-center text-xs text-gray-400">
                No active data. Create a routine to populate analytics.
              </div>
            ) : (
              <div className="h-44 w-full">
                {mounted && (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                      <defs>
                        <linearGradient id="areaColor" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="name" tick={{ fill: '#9CA3AF', fontSize: 9 }} axisLine={false} tickLine={false} />
                      <YAxis domain={[0, 100]} tick={{ fill: '#9CA3AF', fontSize: 10 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', background: '#1F2937', color: '#FFF', fontSize: 11 }} />
                      <Area type="monotone" dataKey="completion" stroke="#7C3AED" strokeWidth={2} fillOpacity={1} fill="url(#areaColor)" />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </div>
            )}
          </div>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 text-center font-medium">
          Analytics are updated dynamically. Creating and checking off routines modifies your records in real-time.
        </p>
      </div>
    );
  };

  // 4. Settings View
  const renderSettingsView = () => {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-border dark:border-white/10 transition-colors space-y-6 text-sm">
        <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Settings & Customization</h4>
        
        <div className="space-y-4">
          {/* Theme */}
          <div className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-white/5">
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">Dark Theme</p>
              <p className="text-xs text-gray-500">Toggle dark mode manually</p>
            </div>
            <div 
              onClick={() => toggleDarkMode()}
              className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors duration-200 ${
                isDarkMode ? 'bg-primary' : 'bg-gray-300 dark:bg-slate-700'
              }`}
            >
              <div 
                className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-200 shadow ${
                  isDarkMode ? 'right-1' : 'left-1'
                }`}
              />
            </div>
          </div>

          {/* Reminders Sound */}
          <div className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-white/5">
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">Reminder Sound</p>
              <p className="text-xs text-gray-500">Alert sound for scheduled timers</p>
            </div>
            <select 
              onChange={(e) => showToast(`Reminder sound set to ${e.target.value}! 🔔`)}
              className="bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-white/10 px-3 py-1.5 rounded-lg text-xs font-semibold outline-none text-gray-900 dark:text-white"
            >
              <option>Ding (Default)</option>
              <option>Chime</option>
              <option>Echo Bell</option>
              <option>Silent</option>
            </select>
          </div>

          {/* Email notifications */}
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">Email Digest</p>
              <p className="text-xs text-gray-500">Receive weekly summaries of progress</p>
            </div>
            <div 
              onClick={() => showToast('Email notifications toggled.')}
              className="w-12 h-6 rounded-full relative cursor-pointer bg-primary"
            >
              <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white shadow" />
            </div>
          </div>
        </div>
      </div>
    );
  };

  // 5. Profile View
  const renderProfileView = () => {
    const joinedDate = 'Joined Today';
    let userRank = 'Routine Novice';
    if (totalTasks >= 1 && totalTasks <= 3) userRank = 'Daily Builder 🌱';
    if (totalTasks > 3) userRank = 'Routine Champion 🏆';

    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-border dark:border-white/10 transition-colors space-y-6 text-sm">
        <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6">User Account Profile</h4>

        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white text-2xl font-bold shadow-lg">
            {userEmail ? userEmail.substring(0, 2).toUpperCase() : 'RF'}
          </div>
          <div>
            <p className="font-bold text-lg text-gray-900 dark:text-white">{userEmail || 'guest@routineflow.app'}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{joinedDate}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-b border-border dark:border-white/10 py-6">
          <div>
            <span className="text-xs text-gray-400 block mb-1">Rank Title</span>
            <span className="font-bold text-gray-800 dark:text-white text-base">{userRank}</span>
          </div>
          <div>
            <span className="text-xs text-gray-400 block mb-1">Active Routines</span>
            <span className="font-bold text-gray-800 dark:text-white text-base">{totalTasks}</span>
          </div>
        </div>

        <button 
          onClick={logout}
          className="w-full bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 hover:dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 rounded-xl py-3 font-semibold text-center transition cursor-pointer"
        >
          Logout Account
        </button>
      </div>
    );
  };

  return (
    <section id="dashboard" className="py-24 bg-white dark:bg-slate-900 transition-colors relative z-0 border-b border-border dark:border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <AnimatedWrapper>
            <span className="text-primary text-sm font-semibold uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full">Dashboard</span>
            <h2 className="mt-4 text-4xl font-extrabold font-heading text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary dark:from-blue-400 dark:to-purple-400">Your Productivity Command Center</h2>
            <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">A beautifully designed dashboard that puts everything at your fingertips.</p>
          </AnimatedWrapper>
        </div>

        <AnimatedWrapper delay={0.2}>
          <div className="relative max-w-5xl mx-auto">
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary blur-3xl opacity-20 dark:opacity-30 -z-10 rounded-[24px]"></div>

            <div className="rounded-[24px] bg-[#F8FAFC] dark:bg-slate-900 border border-border dark:border-white/10 shadow-2xl overflow-hidden transition-colors">
              {/* Browser chrome */}
              <div className="h-10 bg-[#F1F5F9] dark:bg-slate-800 flex items-center justify-between px-4 border-b border-border dark:border-white/10 transition-colors">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <span className="text-[10px] font-semibold text-gray-400 select-none uppercase tracking-widest">
                  Active Panel: {activeDashboardTab}
                </span>
                <div className="w-14" />
              </div>

              {/* Inner Layout */}
              <div className="flex flex-col md:flex-row h-auto md:h-[600px] text-sm">
                
                {/* Sidebar Navigation */}
                {renderSidebar()}

                {/* Main area panel router */}
                <div className="flex-1 p-6 overflow-y-auto bg-slate-50 dark:bg-slate-900/60 transition-colors">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {activeDashboardTab === 'home' && 'Good Day! 👋'}
                        {activeDashboardTab === 'calendar' && 'Routine Calendar'}
                        {activeDashboardTab === 'analytics' && 'Dynamic Analytics'}
                        {activeDashboardTab === 'settings' && 'App Settings'}
                        {activeDashboardTab === 'profile' && 'User Account Profile'}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {activeDashboardTab === 'home' && 'Here is your daily routine summary'}
                        {activeDashboardTab === 'calendar' && 'Check off your consistency trends'}
                        {activeDashboardTab === 'analytics' && 'Watch your growth & streaks progress'}
                        {activeDashboardTab === 'settings' && 'Customize the app to your tastes'}
                        {activeDashboardTab === 'profile' && 'View your statistics and rank level'}
                      </p>
                    </div>
                    
                    {/* Header quick notification */}
                    <button 
                      onClick={() => showToast(`Dashboard panel is fully interactive! Current Routines: ${totalTasks}`)}
                      className="p-2.5 bg-white dark:bg-slate-800 rounded-full border border-border dark:border-white/10 text-gray-500 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition cursor-pointer"
                    >
                      <Bell className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Render content based on active tab */}
                  {activeDashboardTab === 'home' && renderHomeView()}
                  {activeDashboardTab === 'calendar' && renderCalendarView()}
                  {activeDashboardTab === 'analytics' && renderAnalyticsView()}
                  {activeDashboardTab === 'settings' && renderSettingsView()}
                  {activeDashboardTab === 'profile' && renderProfileView()}

                </div>
              </div>
            </div>
          </div>
        </AnimatedWrapper>
      </div>
    </section>
  );
}
