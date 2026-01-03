
import React, { useState } from 'react';
import { AppProvider, useApp } from './store/AppContext';
import TopBar from './components/TopBar';
import DotGrid from './components/DotGrid';
import SettingsPanel from './components/SettingsPanel';
import AuthScreen from './components/AuthScreen';
import InfoModal from './components/InfoModal';

const MainApp: React.FC = () => {
  const { isLoggedIn } = useApp();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [hoveredDate, setHoveredDate] = useState<string | null>(null);

  if (!isLoggedIn) {
    return <AuthScreen />;
  }

  return (
    <div className="relative min-h-screen transition-colors duration-1000 bg-[#fcfcfc] dark:bg-[#0a0a0a] text-neutral-900 dark:text-neutral-100 selection:bg-neutral-200 dark:selection:bg-neutral-800">
      <TopBar 
        hoveredDate={hoveredDate} 
        onInfoClick={() => setIsInfoOpen(true)} 
      />
      
      <main className="relative z-10">
        <DotGrid onHoverDot={setHoveredDate} />
      </main>

      {/* Floating Action Bar (Bottom Right) */}
      <div className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-[50]">
        <button 
          onClick={() => setIsSettingsOpen(true)}
          className="w-14 h-14 md:w-16 md:h-16 bg-white dark:bg-neutral-900 rounded-full border border-neutral-200/80 dark:border-neutral-800 shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all group"
          aria-label="Settings"
        >
          <svg className="w-5 h-5 md:w-6 md:h-6 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      </div>

      <SettingsPanel isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
      <InfoModal isOpen={isInfoOpen} onClose={() => setIsInfoOpen(false)} />

      {/* Subtle branding footer */}
      <footer className="fixed bottom-5 left-5 md:bottom-7 md:left-7 hidden md:block opacity-15 hover:opacity-80 transition-opacity">
        <p className="text-[9px] md:text-[10px] uppercase tracking-[0.35em] md:tracking-[0.4em] font-medium pointer-events-none">One dot at a time</p>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
};

export default App;
