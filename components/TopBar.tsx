
import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '../store/AppContext';
import { formatDetailedTime, calculateTotalDots, getCurrentDotIndex } from '../utils/time';
import { TIME_QUOTES } from '../constants';

interface TopBarProps {
  hoveredDate?: string | null;
  onInfoClick?: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ hoveredDate, onInfoClick }) => {
  const { profile, dots, settings } = useApp();
  const [now, setNow] = useState(new Date());
  
  const quote = useMemo(() => {
    return TIME_QUOTES[Math.floor(Math.random() * TIME_QUOTES.length)];
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 57);
    return () => clearInterval(interval);
  }, []);

  if (!profile) return null;

  const totalDots = calculateTotalDots(profile.unit, settings.maxYears);
  const currentIndex = getCurrentDotIndex(profile.dob, profile.unit);
  const goldCount = Object.values(dots).filter(c => c === 'gold').length;
  const goodCount = Object.values(dots).filter(c => c === 'g').length;
  const livedPercent = Math.round((currentIndex / totalDots) * 100);

  return (
    <div className="fixed top-0 left-0 w-full px-5 py-3 md:px-6 md:py-6 flex flex-col items-center pointer-events-none z-50 gap-2 md:gap-3">
      {/* Prominent Header Container - Better padding and responsive sizing */}
      <div className="relative flex flex-col items-center gap-1.5 md:gap-2 bg-neutral-900/95 dark:bg-black/95 backdrop-blur-2xl px-6 py-3.5 md:px-12 md:py-6 rounded-2xl md:rounded-[2rem] border border-neutral-700/40 pointer-events-auto shadow-2xl shadow-black/40 w-[92vw] md:w-auto max-w-[640px]">
        
        {/* Info Button integrated inside the container top-right */}
        <button 
          onClick={onInfoClick}
          className="absolute top-2.5 right-2.5 md:top-4 md:right-4 w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 active:scale-90 transition-all group"
          aria-label="App Info"
        >
          <span className="text-[11px] md:text-xs font-serif font-bold opacity-30 group-hover:opacity-100 transition-opacity text-white">i</span>
        </button>

        <div className="text-[11px] md:text-[17px] font-mono font-medium tracking-[0.12em] md:tracking-[0.2em] text-neutral-100 dark:text-neutral-300 whitespace-nowrap">
          {formatDetailedTime(now)}
        </div>
        <div className="text-[8px] md:text-[11px] font-light italic tracking-[0.15em] md:tracking-widest text-neutral-500 opacity-70 text-center max-w-[85%] md:max-w-md leading-relaxed px-2">
          "{quote}"
        </div>
      </div>

      {/* Summary Stats */}
      {settings.showStats && (
        <div className="flex items-center gap-2.5 md:gap-5 text-[7.5px] md:text-[9px] font-bold tracking-[0.12em] md:tracking-[0.25em] uppercase opacity-40 bg-white/30 dark:bg-black/20 px-4 py-1.5 md:px-5 md:py-2 rounded-full border border-neutral-200/50 dark:border-neutral-800/50 pointer-events-auto">
          <div className="flex items-center gap-1 md:gap-1.5">
            <div className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-emerald-500"></div>
            <span>{goodCount} Good</span>
          </div>
          <div className="flex items-center gap-1 md:gap-1.5">
            <div className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-amber-400"></div>
            <span>{goldCount} Gold</span>
          </div>
          <div className="flex items-center gap-1 md:gap-1.5 text-neutral-500">
            <span>{livedPercent}% Lived</span>
          </div>
        </div>
      )}

      {/* Hover Information */}
      <div className={`transition-all duration-500 ${hoveredDate ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-2 scale-95'}`}>
        {hoveredDate && (
          <div className="text-[8.5px] md:text-[10px] font-semibold tracking-[0.18em] md:tracking-[0.22em] text-neutral-500 dark:text-neutral-400 uppercase bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm px-4 py-1.5 md:px-5 md:py-2 rounded-full border border-neutral-200/50 dark:border-neutral-800/50 pointer-events-auto">
            {hoveredDate}
          </div>
        )}
      </div>
    </div>
  );
};

export default TopBar;
