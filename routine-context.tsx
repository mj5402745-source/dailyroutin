'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Routine {
  id: string;
  name: string;
  category: string;
  color: string;
  icon: string;
  repeat: string;
  reminder: boolean;
  priority: 'High' | 'Medium' | 'Low';
  completed: boolean;
  time: string;
}

interface FormDraft {
  name: string;
  category: string;
  color: string;
  icon: string;
  repeat: string;
  reminder: boolean;
  priority: 'High' | 'Medium' | 'Low';
  time: string;
}

interface RoutineContextType {
  isLoggedIn: boolean;
  userEmail: string;
  login: (email: string) => void;
  logout: () => void;
  routines: Routine[];
  addRoutine: (routine: Omit<Routine, 'id' | 'completed'>) => void;
  toggleRoutineCompletion: (id: string) => void;
  deleteRoutine: (id: string) => void;
  activeDashboardTab: string;
  setActiveDashboardTab: (tab: string) => void;
  isDarkMode: boolean;
  toggleDarkMode: (force?: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  clearToast: () => void;
  formDraft: FormDraft;
  setFormDraft: React.Dispatch<React.SetStateAction<FormDraft>>;
}

const defaultFormDraft: FormDraft = {
  name: 'Morning Exercise',
  category: 'Health & Fitness',
  color: '#3B82F6',
  icon: 'Activity',
  repeat: 'Daily',
  reminder: false,
  priority: 'High',
  time: '06:30 AM',
};

const RoutineContext = createContext<RoutineContextType | undefined>(undefined);

export function RoutineProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [activeDashboardTab, setActiveDashboardTab] = useState('home');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [formDraft, setFormDraft] = useState<FormDraft>(defaultFormDraft);

  // Initialize state from localStorage if available
  useEffect(() => {
    const savedLoggedIn = localStorage.getItem('rf_logged_in');
    const savedEmail = localStorage.getItem('rf_user_email');
    const savedRoutines = localStorage.getItem('rf_routines');
    const savedDarkMode = localStorage.getItem('rf_dark_mode');

    if (savedLoggedIn === 'true') {
      setIsLoggedIn(true);
      if (savedEmail) setUserEmail(savedEmail);
    }
    if (savedRoutines) {
      try {
        setRoutines(JSON.parse(savedRoutines));
      } catch (e) {
        console.error('Error parsing routines', e);
      }
    }
    if (savedDarkMode === 'true') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const login = (email: string) => {
    setIsLoggedIn(true);
    setUserEmail(email);
    localStorage.setItem('rf_logged_in', 'true');
    localStorage.setItem('rf_user_email', email);
    showToast('Logged in successfully! Welcome back.');
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUserEmail('');
    localStorage.removeItem('rf_logged_in');
    localStorage.removeItem('rf_user_email');
    showToast('Logged out successfully.');
  };

  const addRoutine = (newRoutine: Omit<Routine, 'id' | 'completed'>) => {
    const routine: Routine = {
      ...newRoutine,
      id: Math.random().toString(36).substring(2, 9),
      completed: false,
    };
    const updated = [...routines, routine];
    setRoutines(updated);
    localStorage.setItem('rf_routines', JSON.stringify(updated));
    showToast(`Routine "${routine.name}" created successfully!`);
  };

  const toggleRoutineCompletion = (id: string) => {
    const updated = routines.map((r) =>
      r.id === id ? { ...r, completed: !r.completed } : r
    );
    setRoutines(updated);
    localStorage.setItem('rf_routines', JSON.stringify(updated));
    
    const item = routines.find(r => r.id === id);
    if (item) {
      if (!item.completed) {
        showToast(`Completed: ${item.name}! 🎉`);
      }
    }
  };

  const deleteRoutine = (id: string) => {
    const updated = routines.filter((r) => r.id !== id);
    setRoutines(updated);
    localStorage.setItem('rf_routines', JSON.stringify(updated));
    showToast('Routine deleted.');
  };

  const toggleDarkMode = (force?: boolean) => {
    const nextVal = force !== undefined ? force : !isDarkMode;
    setIsDarkMode(nextVal);
    localStorage.setItem('rf_dark_mode', String(nextVal));
    if (nextVal) {
      document.documentElement.classList.add('dark');
      showToast('Dark mode enabled 🌙');
    } else {
      document.documentElement.classList.remove('dark');
      showToast('Light mode enabled ☀️');
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const clearToast = () => {
    setToastMessage(null);
  };

  return (
    <RoutineContext.Provider
      value={{
        isLoggedIn,
        userEmail,
        login,
        logout,
        routines,
        addRoutine,
        toggleRoutineCompletion,
        deleteRoutine,
        activeDashboardTab,
        setActiveDashboardTab,
        isDarkMode,
        toggleDarkMode,
        toastMessage,
        showToast,
        clearToast,
        formDraft,
        setFormDraft,
      }}
    >
      {children}
      
      {/* Dynamic Toast system */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-[9999] bg-[#111827] text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-white/10 flex items-center gap-3 animate-fade-in">
          <span className="font-medium text-sm">{toastMessage}</span>
          <button 
            onClick={clearToast}
            className="text-white/60 hover:text-white font-bold ml-2 focus:outline-none"
          >
            ×
          </button>
        </div>
      )}
    </RoutineContext.Provider>
  );
}

export function useRoutines() {
  const context = useContext(RoutineContext);
  if (context === undefined) {
    throw new Error('useRoutines must be used within a RoutineProvider');
  }
  return context;
}
