
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppState, UserProfile, Settings, ColorType, LifeUnit } from '../types';
import { MAX_GOLD_DOTS, MAX_YEARS_DEFAULT } from '../constants';

interface AppContextType extends AppState {
  setProfile: (profile: UserProfile | null) => void;
  updateDot: (index: number, color: ColorType) => void;
  updateSettings: (settings: Partial<Settings>) => void;
  login: () => void;
  logout: () => void;
  hardDelete: () => void;
}

const defaultSettings: Settings = {
  remindersEnabled: false,
  reminderChannel: 'none',
  contactInfo: '',
  reminderMessage: 'Hello! A dot is about to settle. How was your {unit}?',
  darkMode: true,
  showStats: false,
  goldLimit: MAX_GOLD_DOTS,
  hardGoldRule: true,
  showPhases: false,
  maxYears: MAX_YEARS_DEFAULT,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [dots, setDots] = useState<Record<number, ColorType>>({});
  const [settings, setSettings] = useState<Settings>(defaultSettings);

  // Initialize from LocalStorage and handle URL parameters for notifications
  useEffect(() => {
    const saved = localStorage.getItem('see_your_life_data');
    let initialDots = {};
    let initialProfile = null;
    let initialIsLoggedIn = false;
    let initialSettings = defaultSettings;

    if (saved) {
      const parsed = JSON.parse(saved);
      initialIsLoggedIn = parsed.isLoggedIn || false;
      initialProfile = parsed.profile || null;
      initialDots = parsed.dots || {};
      initialSettings = { ...defaultSettings, ...parsed.settings };
    }

    // Handle deep links from notifications: ?dot=INDEX&status=VAL
    const params = new URLSearchParams(window.location.search);
    const dotIdx = params.get('dot');
    const status = params.get('status');

    if (dotIdx !== null && status !== null && (status === 'g' || status === 'o' || status === 'r')) {
      const idx = parseInt(dotIdx);
      if (!isNaN(idx)) {
        initialDots = { ...initialDots, [idx]: status as ColorType };
        // Clear params to prevent re-triggering on refresh
        window.history.replaceState({}, document.title, window.location.pathname);
        console.log(`Deep link update: Dot ${idx} set to ${status}`);
      }
    }

    setIsLoggedIn(initialIsLoggedIn);
    setProfile(initialProfile);
    setDots(initialDots);
    setSettings(initialSettings);
  }, []);

  useEffect(() => {
    localStorage.setItem('see_your_life_data', JSON.stringify({
      isLoggedIn,
      profile,
      dots,
      settings
    }));
    
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isLoggedIn, profile, dots, settings]);

  const updateDot = (index: number, color: ColorType) => {
    const goldCount = Object.values(dots).filter(c => c === 'gold').length;
    if (color === 'gold' && goldCount >= settings.goldLimit) return;
    setDots(prev => ({ ...prev, [index]: color }));
  };

  const updateSettings = (newSettings: Partial<Settings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const login = () => setIsLoggedIn(true);
  const logout = () => setIsLoggedIn(false);
  const hardDelete = () => {
    localStorage.removeItem('see_your_life_data');
    setIsLoggedIn(false);
    setProfile(null);
    setDots({});
    setSettings(defaultSettings);
  };

  return (
    <AppContext.Provider value={{
      isLoggedIn, profile, dots, settings,
      setProfile, updateDot, updateSettings, login, logout, hardDelete
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
