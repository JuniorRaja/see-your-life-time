import React, { useState, useRef, useEffect, useCallback, memo } from 'react';
import { useApp } from '../store/AppContext';

// ============================================
// COMMENTED OUT: Original ScrollPicker component
// ============================================
/*
interface ScrollPickerProps {
  items: (string | number)[];
  initialIndex: number;
  onChangeIndex: (index: number) => void;
}

const ScrollPicker = memo(({ items, initialIndex, onChangeIndex }: ScrollPickerProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const itemHeight = 48;
  const velocityRef = useRef(0);
  const lastYRef = useRef(0);
  const lastTimeRef = useRef(0);
  const isDraggingRef = useRef(false);
  const animationRef = useRef<number | null>(null);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const currentIndexRef = useRef(initialIndex);
  const [displayIndex, setDisplayIndex] = useState(initialIndex);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = initialIndex * itemHeight;
    }
  }, []);

  const updateIndex = useCallback((newIndex: number) => {
    if (newIndex !== currentIndexRef.current && newIndex >= 0 && newIndex < items.length) {
      currentIndexRef.current = newIndex;
      setDisplayIndex(newIndex);
      onChangeIndex(newIndex);
    }
  }, [items.length, onChangeIndex]);

  const snapToNearest = useCallback(() => {
    if (!scrollRef.current || isDraggingRef.current) return;
    const currentScroll = scrollRef.current.scrollTop;
    const targetIndex = Math.round(currentScroll / itemHeight);
    const clampedIndex = Math.max(0, Math.min(items.length - 1, targetIndex));
    const targetScroll = clampedIndex * itemHeight;
    scrollRef.current.scrollTo({ top: targetScroll, behavior: 'smooth' });
    updateIndex(clampedIndex);
  }, [items.length, updateIndex]);

  const applyMomentum = useCallback(() => {
    if (!scrollRef.current || isDraggingRef.current) return;
    const friction = 0.92;
    const minVelocity = 0.3;
    if (Math.abs(velocityRef.current) > minVelocity) {
      scrollRef.current.scrollTop += velocityRef.current;
      velocityRef.current *= friction;
      animationRef.current = requestAnimationFrame(applyMomentum);
    } else {
      velocityRef.current = 0;
      snapToNearest();
    }
  }, [snapToNearest]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    isDraggingRef.current = true;
    lastYRef.current = e.touches[0].clientY;
    lastTimeRef.current = performance.now();
    velocityRef.current = 0;
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = null;
    }
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDraggingRef.current || !scrollRef.current) return;
    e.preventDefault();
    const currentY = e.touches[0].clientY;
    const currentTime = performance.now();
    const deltaY = lastYRef.current - currentY;
    const deltaTime = currentTime - lastTimeRef.current;
    if (deltaTime > 0) {
      velocityRef.current = (deltaY / deltaTime) * 16;
    }
    scrollRef.current.scrollTop += deltaY;
    lastYRef.current = currentY;
    lastTimeRef.current = currentTime;
    const index = Math.round(scrollRef.current.scrollTop / itemHeight);
    if (index >= 0 && index < items.length) {
      setDisplayIndex(index);
    }
  }, [items.length]);

  const handleTouchEnd = useCallback(() => {
    isDraggingRef.current = false;
    velocityRef.current *= 3;
    if (Math.abs(velocityRef.current) > 1) {
      animationRef.current = requestAnimationFrame(applyMomentum);
    } else {
      snapToNearest();
    }
  }, [applyMomentum, snapToNearest]);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    if (!scrollRef.current) return;
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    const amplifiedDelta = e.deltaY * 1.5;
    scrollRef.current.scrollTop += amplifiedDelta;
    const index = Math.round(scrollRef.current.scrollTop / itemHeight);
    if (index >= 0 && index < items.length) {
      setDisplayIndex(index);
    }
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }
    scrollTimeoutRef.current = setTimeout(snapToNearest, 120);
  }, [items.length, snapToNearest]);

  const handleItemClick = useCallback((idx: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: idx * itemHeight, behavior: 'smooth' });
      updateIndex(idx);
    }
  }, [updateIndex]);

  useEffect(() => {
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  return (
    <div className="relative h-40 md:h-48 w-full group touch-none">
      <div className="absolute top-1/2 left-0 right-0 h-10 md:h-12 -translate-y-1/2 bg-neutral-100 dark:bg-neutral-900 rounded-xl -z-10 border border-neutral-200/50 dark:border-white/5"></div>
      <div
        ref={scrollRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onWheel={handleWheel}
        className="h-full overflow-y-scroll no-scrollbar py-16 md:py-20 overscroll-none"
        style={{ scrollBehavior: 'auto' }}
      >
        {items.map((item, idx) => (
          <div
            key={idx}
            onClick={() => handleItemClick(idx)}
            className={`h-10 md:h-12 flex items-center justify-center cursor-pointer select-none transition-all duration-150 ${
              idx === displayIndex
                ? 'text-lg md:text-xl font-bold opacity-100'
                : 'text-xs md:text-sm opacity-30 scale-90 hover:opacity-50'
            }`}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
});

ScrollPicker.displayName = 'ScrollPicker';
*/
// ============================================
// END COMMENTED OUT ScrollPicker
// ============================================

// Grid selection component for months, decades, and years
interface GridSelectorProps {
  items: { label: string; value: number | string }[];
  selected: number | string | null;
  onSelect: (value: number | string) => void;
  columns?: number;
}

const GridSelector: React.FC<GridSelectorProps> = ({ items, selected, onSelect, columns = 4 }) => {
  return (
    <div 
      className="grid gap-2 md:gap-3 w-full max-w-sm mx-auto"
      style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
    >
      {items.map((item, idx) => (
        <button
          key={idx}
          onClick={() => onSelect(item.value)}
          className={`
            py-3 md:py-4 px-2 rounded-xl text-[10px] md:text-xs font-bold uppercase tracking-wider
            transition-all duration-300 transform hover:scale-105 active:scale-95
            ${selected === item.value
              ? 'bg-black dark:bg-white text-white dark:text-black shadow-lg'
              : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 border border-neutral-200 dark:border-neutral-800'
            }
          `}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
};

// Particle component for the button animation
const Particle: React.FC<{ delay: number; x: number }> = ({ delay, x }) => (
  <div
    className="absolute w-1 h-1 bg-amber-400 rounded-full opacity-0 animate-particle"
    style={{
      left: `${x}%`,
      bottom: '50%',
      animationDelay: `${delay}s`,
    }}
  />
);

// Animated Enter Button with glow and particles
const AnimatedEnterButton: React.FC<{ onClick: () => void }> = ({ onClick }) => {
  const [particles] = useState(() => 
    Array.from({ length: 8 }, (_, i) => ({
      id: i,
      delay: Math.random() * 2,
      x: 10 + Math.random() * 80,
    }))
  );

  return (
    <div className="relative animate-roll-in">
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-amber-400/20 via-yellow-300/30 to-amber-400/20 rounded-[2rem] blur-xl animate-glow-pulse" />
      
      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden rounded-[2rem]">
        {particles.map((p) => (
          <Particle key={p.id} delay={p.delay} x={p.x} />
        ))}
      </div>
      
      {/* Button */}
      <button
        onClick={onClick}
        className="relative w-full py-5 md:py-6 bg-black dark:bg-white text-white dark:text-black rounded-[2rem] text-[11px] md:text-[12px] font-black tracking-[0.5em] uppercase transition-all hover:scale-[1.02] active:scale-[0.98] shadow-2xl dark:shadow-white/10 overflow-hidden"
      >
        <span className="relative z-10">Enter The Chronicle</span>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
      </button>
    </div>
  );
};

type DateStep = 'month' | 'decade' | 'year' | 'unit';

const AuthScreen: React.FC = () => {
  const { login, setProfile } = useApp();
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [selectedDecade, setSelectedDecade] = useState<number | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [unit, setUnit] = useState<'week' | 'month' | null>(null);
  const [step, setStep] = useState(1);
  const [dateStep, setDateStep] = useState<DateStep>('month');

  const months = [
    { label: 'Jan', value: 0 },
    { label: 'Feb', value: 1 },
    { label: 'Mar', value: 2 },
    { label: 'Apr', value: 3 },
    { label: 'May', value: 4 },
    { label: 'Jun', value: 5 },
    { label: 'Jul', value: 6 },
    { label: 'Aug', value: 7 },
    { label: 'Sep', value: 8 },
    { label: 'Oct', value: 9 },
    { label: 'Nov', value: 10 },
    { label: 'Dec', value: 11 },
  ];

  const decades = [
    { label: '2020s', value: 2020 },
    { label: '2010s', value: 2010 },
    { label: '2000s', value: 2000 },
    { label: '1990s', value: 1990 },
    { label: '1980s', value: 1980 },
    { label: '1970s', value: 1970 },
    { label: '1960s', value: 1960 },
    { label: '1950s', value: 1950 },
    { label: '1940s', value: 1940 },
    { label: '1930s', value: 1930 },
    { label: '1920s', value: 1920 },
    { label: '1910s', value: 1910 },
  ];

  const getYearsInDecade = (decade: number) => {
    const currentYear = new Date().getFullYear();
    return Array.from({ length: 10 }, (_, i) => {
      const year = decade + i;
      return { label: year.toString(), value: year };
    }).filter(y => y.value <= currentYear);
  };

  const handleMonthSelect = (value: number | string) => {
    setSelectedMonth(value as number);
    setDateStep('decade');
  };

  const handleDecadeSelect = (value: number | string) => {
    setSelectedDecade(value as number);
    setDateStep('year');
  };

  const handleYearSelect = (value: number | string) => {
    setSelectedYear(value as number);
    setDateStep('unit');
  };

  const handleUnitSelect = (selectedUnit: 'week' | 'month') => {
    setUnit(selectedUnit);
  };

  const handleBack = () => {
    if (dateStep === 'decade') {
      setDateStep('month');
      setSelectedMonth(null);
    } else if (dateStep === 'year') {
      setDateStep('decade');
      setSelectedDecade(null);
    } else if (dateStep === 'unit') {
      setDateStep('year');
      setSelectedYear(null);
      setUnit(null);
    }
  };

  const handleStart = () => {
    if (selectedMonth === null || selectedYear === null || !unit) return;
    const dob = `${selectedYear}-${(selectedMonth + 1).toString().padStart(2, '0')}-01`;
    setProfile({ dob, unit });
    login();
  };

  const isComplete = selectedMonth !== null && selectedYear !== null && unit !== null;

  const getStepLabel = () => {
    switch (dateStep) {
      case 'month': return 'Select Your Birth Month';
      case 'decade': return 'Select Your Birth Decade';
      case 'year': return 'Select Your Birth Year';
      case 'unit': return 'Choose Your Perspective';
    }
  };

  const getSelectionSummary = () => {
    const parts = [];
    if (selectedMonth !== null) parts.push(months[selectedMonth].label);
    if (selectedYear !== null) parts.push(selectedYear);
    return parts.length > 0 ? parts.join(' ') : null;
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-white dark:bg-[#000000] text-black dark:text-white transition-colors duration-700">
      <div className="max-w-md w-full space-y-12 md:space-y-16 text-center">
        <div className="space-y-4 md:space-y-6">
          <h1 className="text-3xl md:text-4xl font-black tracking-[0.4em] uppercase animate-in fade-in duration-1000">Your Life Time</h1>
          <p className="text-[9px] md:text-[11px] text-neutral-500 dark:text-neutral-400 uppercase tracking-[0.3em] font-medium px-4 leading-relaxed">
            Every dot is a moment. Every moment is yours.
          </p>
        </div>

        {step === 1 ? (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="flex flex-col gap-3">
              <button
                onClick={() => setStep(2)}
                className="w-full py-4 md:py-5 px-6 bg-black dark:bg-white text-white dark:text-black rounded-2xl flex items-center justify-center gap-3 md:gap-4 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl dark:shadow-neutral-900/40"
              >
                <span className="text-xs md:text-sm font-bold uppercase tracking-widest">Sign in with Google</span>
              </button>

              <button
                onClick={() => setStep(2)}
                className="w-full py-4 md:py-5 px-6 bg-transparent text-black dark:text-white border-2 border-black dark:border-white rounded-2xl flex items-center justify-center gap-3 md:gap-4 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
              >
                <span className="text-xs md:text-sm font-bold uppercase tracking-widest">Sign in with Facebook</span>
              </button>

              <div className="flex items-center gap-4 my-2">
                <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-800"></div>
                <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-neutral-400">or</span>
                <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-800"></div>
              </div>

              <button
                onClick={() => setStep(2)}
                className="w-full py-4 bg-transparent text-neutral-400 dark:text-neutral-500 rounded-2xl text-[10px] md:text-[11px] font-bold tracking-[0.3em] uppercase hover:text-black dark:hover:text-white transition-all"
              >
                Continue as Guest
              </button>
            </div>
            <p className="text-[8px] md:text-[9px] text-neutral-400 dark:text-neutral-600 italic font-light px-8 leading-relaxed uppercase tracking-[0.1em]">
              "No tracking. No social feeds. Just your time."
            </p>
          </div>
        ) : (
          <div className="space-y-8 md:space-y-10 animate-in fade-in zoom-in-95 duration-700">
            {/* Selection Summary */}
            {getSelectionSummary() && (
              <div className="text-[10px] md:text-xs text-neutral-400 dark:text-neutral-500 uppercase tracking-[0.3em] font-medium">
                {getSelectionSummary()}
              </div>
            )}

            {/* Step Label with Back Button */}
            <div className="flex items-center justify-center gap-3">
              {dateStep !== 'month' && (
                <button
                  onClick={handleBack}
                  className="text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              )}
              <label className="text-[9px] md:text-[10px] uppercase tracking-[0.4em] font-black text-neutral-300 dark:text-neutral-700">
                {getStepLabel()}
              </label>
            </div>

            {/* Date Selection Grids */}
            <div className="space-y-6">
              {dateStep === 'month' && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <GridSelector
                    items={months}
                    selected={selectedMonth}
                    onSelect={handleMonthSelect}
                    columns={4}
                  />
                </div>
              )}

              {dateStep === 'decade' && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <GridSelector
                    items={decades}
                    selected={selectedDecade}
                    onSelect={handleDecadeSelect}
                    columns={4}
                  />
                </div>
              )}

              {dateStep === 'year' && selectedDecade !== null && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <GridSelector
                    items={getYearsInDecade(selectedDecade)}
                    selected={selectedYear}
                    onSelect={handleYearSelect}
                    columns={5}
                  />
                </div>
              )}

              {dateStep === 'unit' && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500 space-y-6">
                  <div className="relative flex p-1 bg-neutral-100 dark:bg-neutral-900 rounded-2xl max-w-[280px] mx-auto border border-neutral-200 dark:border-neutral-800">
                    <div
                      className={`absolute inset-y-1 transition-all duration-500 ease-out bg-black dark:bg-white rounded-xl shadow-lg w-[calc(50%-4px)] ${
                        unit === 'week' ? 'translate-x-1' : unit === 'month' ? 'translate-x-[calc(100%+4px)]' : 'opacity-0'
                      }`}
                    />
                    <button
                      onClick={() => handleUnitSelect('week')}
                      className={`relative z-10 flex-1 py-3 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 ${
                        unit === 'week' ? 'text-white dark:text-black' : 'text-neutral-400'
                      }`}
                    >
                      Weeks
                    </button>
                    <button
                      onClick={() => handleUnitSelect('month')}
                      className={`relative z-10 flex-1 py-3 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 ${
                        unit === 'month' ? 'text-white dark:text-black' : 'text-neutral-400'
                      }`}
                    >
                      Months
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Animated Enter Button - only shows when complete */}
            {isComplete && (
              <AnimatedEnterButton onClick={handleStart} />
            )}
          </div>
        )}
      </div>

      {/* CSS for animations */}
      <style>{`
        @keyframes roll-in {
          0% {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        @keyframes glow-pulse {
          0%, 100% {
            opacity: 0.5;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.02);
          }
        }
        
        @keyframes particle {
          0% {
            opacity: 0;
            transform: translateY(0) scale(0);
          }
          20% {
            opacity: 1;
            transform: translateY(-10px) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(-40px) scale(0);
          }
        }
        
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        
        .animate-roll-in {
          animation: roll-in 0.6s ease-out forwards;
        }
        
        .animate-glow-pulse {
          animation: glow-pulse 2s ease-in-out infinite;
        }
        
        .animate-particle {
          animation: particle 2s ease-out infinite;
        }
        
        .animate-shimmer {
          animation: shimmer 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default AuthScreen;
