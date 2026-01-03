
import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { calculateTotalDots, getCurrentDotIndex, getDotDateRange } from '../utils/time';
import { COLORS, LIFE_PHASES } from '../constants';
import { ColorType } from '../types';

interface DotGridProps {
  onHoverDot: (dateRange: string | null) => void;
}

const DotGrid: React.FC<DotGridProps> = ({ onHoverDot }) => {
  const { profile, dots, updateDot, settings } = useApp();
  const [selectedDot, setSelectedDot] = useState<number | null>(null);

  if (!profile) return null;

  const totalDots = calculateTotalDots(profile.unit, settings.maxYears);
  const currentIndex = getCurrentDotIndex(profile.dob, profile.unit);
  const goldUsed = Object.values(dots).filter(c => c === 'gold').length;

  const handleDotClick = (index: number) => {
    if (index === currentIndex) {
      setSelectedDot(index);
    }
  };

  const applyColor = (color: ColorType) => {
    if (selectedDot !== null) {
      updateDot(selectedDot, color);
      setSelectedDot(null);
    }
  };

  // Grouping logic based on new requirements
  // Months: 36 per row (3 years)
  // Weeks: 52 per row (1 year), split to 26 on mobile
  const unitsPerYear = profile.unit === 'week' ? 52 : 12;
  const rowSize = profile.unit === 'week' ? 52 : 36;
  const totalRows = Math.ceil(totalDots / rowSize);

  return (
    <div className="min-h-screen pt-32 md:pt-48 pb-32 md:pb-48 px-3 md:px-8 flex flex-col items-center overflow-x-hidden">
      <div className="w-full max-w-4xl flex flex-col gap-1 md:gap-2 items-start">
        {Array.from({ length: totalRows }).map((_, rowIndex) => {
          const rowStartIndex = rowIndex * rowSize;
          const ageAtStart = profile.unit === 'week' ? rowIndex : rowIndex * 3;
          
          // Check if any year in this row starts a phase
          const phase = settings.showPhases 
            ? LIFE_PHASES.find(p => {
                if (profile.unit === 'week') return p.start === ageAtStart;
                // For months (3 years per row), check if any of the 3 years starts a phase
                return p.start >= ageAtStart && p.start < ageAtStart + 3;
              })
            : null;

          return (
            <div key={rowIndex} className="flex items-start gap-2 md:gap-4 group/row w-full">
              {/* Row Label (Age) */}
              <div className="flex flex-col items-end w-5 md:w-8 flex-shrink-0 pt-0.5">
                <span className="text-[7px] md:text-[9px] font-mono font-bold opacity-15 dark:opacity-25 group-hover/row:opacity-80 transition-opacity select-none">
                  {ageAtStart}
                </span>
                {phase && (
                  <span className="text-[6px] md:text-[7px] font-black uppercase tracking-tighter opacity-20 group-hover/row:opacity-70 transition-opacity whitespace-nowrap mt-1 writing-vertical h-10 md:h-12">
                    {phase.label}
                  </span>
                )}
              </div>

              {/* Dot Row */}
              <div 
                className={`grid gap-[2px] md:gap-[2.5px] flex-grow ${
                  profile.unit === 'week' 
                    ? 'grid-cols-[repeat(26,minmax(0,1fr))] md:grid-cols-[repeat(52,minmax(0,1fr))]' 
                    : 'grid-cols-[repeat(12,minmax(0,1fr))] md:grid-cols-[repeat(36,minmax(0,1fr))]'
                }`}
              >
                {Array.from({ length: rowSize }).map((_, colIndex) => {
                  const absoluteIndex = rowStartIndex + colIndex;
                  if (absoluteIndex >= totalDots) return null;

                  const isFuture = absoluteIndex > currentIndex;
                  const isCurrent = absoluteIndex === currentIndex;
                  const dotColor = dots[absoluteIndex];

                  // Dot size classes - smaller and more compact
                  const sizeClass = profile.unit === 'week' 
                    ? "aspect-square w-full min-w-[2px] max-w-[8px]" 
                    : "aspect-square w-full min-w-[4px] max-w-[12px]";

                  let dotClass = `${sizeClass} rounded-full transition-all duration-200 `;
                  
                  if (isFuture) {
                    dotClass += COLORS.future + " opacity-10 md:opacity-15";
                  } else if (isCurrent) {
                    dotClass += (COLORS[dotColor] || COLORS.none) + " " + COLORS.current + " cursor-pointer scale-110 md:scale-125 z-10 shadow-[0_0_6px_rgba(255,255,255,0.3)]";
                  } else {
                    dotClass += (COLORS[dotColor] || COLORS.none) + " hover:scale-[2] md:hover:scale-[2.5] hover:z-20 transition-transform cursor-crosshair z-0";
                  }

                  return (
                    <div
                      key={colIndex}
                      onClick={() => handleDotClick(absoluteIndex)}
                      onMouseEnter={() => !isFuture && onHoverDot(getDotDateRange(absoluteIndex, profile.dob, profile.unit))}
                      onMouseLeave={() => onHoverDot(null)}
                      className={dotClass}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Settle Modal */}
      {selectedDot !== null && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-2xl z-[100] flex items-center justify-center p-4 md:p-6">
          <div className="bg-white dark:bg-neutral-900 w-full max-w-[340px] md:max-w-sm rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-12 border border-white/5 shadow-2xl space-y-8 md:space-y-10 animate-in zoom-in-95 duration-500">
            <div className="text-center space-y-2 md:space-y-3">
              <h3 className="text-[9px] md:text-[11px] font-bold tracking-[0.35em] md:tracking-[0.5em] uppercase opacity-30">The Present</h3>
              <p className="text-[11px] md:text-sm text-neutral-400 font-light leading-relaxed">How was this slice of existence?</p>
            </div>

            <div className="grid grid-cols-2 gap-3 md:gap-5">
              <button onClick={() => applyColor('g')} className="group flex flex-col items-center gap-2 md:gap-3 p-3 md:p-4 rounded-2xl md:rounded-3xl hover:bg-emerald-500/5 active:scale-95 transition-all">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-emerald-500 shadow-xl shadow-emerald-500/20 group-hover:scale-110 transition-transform"></div>
                <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-[0.15em] md:tracking-widest text-emerald-500">Bright</span>
              </button>
              
              <button onClick={() => applyColor('o')} className="group flex flex-col items-center gap-2 md:gap-3 p-3 md:p-4 rounded-2xl md:rounded-3xl hover:bg-orange-500/5 active:scale-95 transition-all">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-orange-400 shadow-xl shadow-orange-400/20 group-hover:scale-110 transition-transform"></div>
                <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-[0.15em] md:tracking-widest text-orange-400">Okay</span>
              </button>

              <button onClick={() => applyColor('r')} className="group flex flex-col items-center gap-2 md:gap-3 p-3 md:p-4 rounded-2xl md:rounded-3xl hover:bg-rose-500/5 active:scale-95 transition-all">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-rose-500 shadow-xl shadow-rose-500/20 group-hover:scale-110 transition-transform"></div>
                <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-[0.15em] md:tracking-widest text-rose-500">Hard</span>
              </button>

              {goldUsed < settings.goldLimit && (
                <button onClick={() => applyColor('gold')} className="group flex flex-col items-center gap-2 md:gap-3 p-3 md:p-4 rounded-2xl md:rounded-3xl hover:bg-amber-500/5 active:scale-95 transition-all">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-amber-400 shadow-2xl shadow-amber-400/40 group-hover:scale-110 transition-transform animate-gold-glow"></div>
                  <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-[0.15em] md:tracking-widest text-amber-500">Gold</span>
                </button>
              )}
            </div>

            <button onClick={() => setSelectedDot(null)} className="w-full py-3 md:py-4 text-[8px] md:text-[10px] uppercase tracking-[0.25em] md:tracking-[0.3em] font-medium text-neutral-500 hover:text-white active:scale-95 transition-all">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DotGrid;
