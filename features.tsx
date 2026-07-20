'use client';

import { AnimatedWrapper } from '@/components/animated-wrapper';
import { useRoutines } from './routine-context';
import {
  CalendarDays,
  Target,
  BarChart3,
  Calendar,
  Bell,
  TrendingUp,
  Moon,
  BellRing,
  Sparkles
} from 'lucide-react';

const features = [
  {
    title: 'Daily Routine',
    description: 'Plan and organize your daily tasks with a beautiful, intuitive interface.',
    icon: CalendarDays,
  },
  {
    title: 'Habit Tracker',
    description: 'Build positive habits with streak tracking and visual progress indicators.',
    icon: Target,
  },
  {
    title: 'Analytics',
    description: 'Gain insights into your productivity with detailed charts and statistics.',
    icon: BarChart3,
  },
  {
    title: 'Calendar',
    description: 'View your schedule in a clean calendar view with drag-and-drop support.',
    icon: Calendar,
  },
  {
    title: 'Task Reminder',
    description: 'Never miss a task with smart notifications and customizable reminders.',
    icon: Bell,
  },
  {
    title: 'Progress Tracking',
    description: 'Track your improvement over time with visual progress bars and milestones.',
    icon: TrendingUp,
  },
  {
    title: 'Dark Mode',
    description: 'Easy on the eyes with a beautiful dark theme that adapts automatically.',
    icon: Moon,
  },
  {
    title: 'Notifications',
    description: 'Stay informed with real-time push notifications for all your routines.',
    icon: BellRing,
  },
  {
    title: 'Custom Builder',
    description: 'Create personalized routines with our powerful drag-and-drop builder.',
    icon: Sparkles,
  }
];

export function Features() {
  const { toggleDarkMode, setActiveDashboardTab, showToast } = useRoutines();

  const handleFeatureClick = (title: string) => {
    switch (title) {
      case 'Dark Mode':
        toggleDarkMode();
        break;
      case 'Custom Builder':
        document.getElementById('create-routine')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'Daily Routine':
      case 'Habit Tracker':
        setActiveDashboardTab('home');
        document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' });
        if (title === 'Habit Tracker') {
          showToast('Habit Streaks are updated dynamically in your dashboard! 🔥');
        }
        break;
      case 'Analytics':
        setActiveDashboardTab('analytics');
        document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'Calendar':
        setActiveDashboardTab('calendar');
        document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'Task Reminder':
        setActiveDashboardTab('settings');
        document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' });
        showToast('Set reminders and sounds inside your Dashboard Settings! 🔔');
        break;
      case 'Notifications':
        showToast('🔔 MOCK NOTIFICATION: Time to start your routine!');
        break;
      case 'Progress Tracking':
        setActiveDashboardTab('home');
        document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' });
        showToast('Check off tasks in the dashboard to see your progress ring grow! 📈');
        break;
      default:
        break;
    }
  };

  return (
    <section id="features" className="py-24 bg-[#F8FAFC] dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <AnimatedWrapper>
            <span className="text-primary text-sm font-semibold uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full">Features</span>
            <h2 className="mt-4 text-4xl font-extrabold font-heading text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary dark:from-blue-400 dark:to-purple-400">Everything You Need to Stay on Track</h2>
            <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">Powerful tools designed to help you build better habits and routines.</p>
          </AnimatedWrapper>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <AnimatedWrapper key={index} delay={index * 0.1}>
                <div 
                  onClick={() => handleFeatureClick(feature.title)}
                  className="bg-white dark:bg-slate-800 rounded-[20px] p-8 border border-border dark:border-white/10 hover:shadow-xl hover:border-primary/20 dark:hover:border-primary/30 hover:-translate-y-2 transition-all duration-300 h-full cursor-pointer group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-primary dark:text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">{feature.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 mt-2 leading-relaxed text-sm md:text-base">{feature.description}</p>
                </div>
              </AnimatedWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
