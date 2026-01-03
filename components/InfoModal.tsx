
import React from 'react';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-6">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-xl"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md bg-white dark:bg-neutral-950 rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-neutral-100 dark:border-neutral-900 animate-in zoom-in-95 duration-300">
        <div className="space-y-6 md:space-y-8 text-center">
          <div className="space-y-2 md:space-y-3">
            <h2 className="text-[10px] md:text-[12px] font-black uppercase tracking-[0.4em] md:tracking-[0.6em] text-neutral-300">About</h2>
            <h3 className="text-xl md:text-2xl font-extralight tracking-tight">One dot, one moment.</h3>
          </div>

          <div className="space-y-4 md:space-y-6 text-xs md:text-sm text-neutral-500 dark:text-neutral-400 font-light leading-relaxed text-left md:text-center">
            <p>
              See Your Life Time is a visualization of your most precious resource: <strong>Time</strong>.
            </p>
            <p>
              Each dot represents one week or month of your existence. From your first breath to your 90th year, this grid provides a quiet perspective on the scale of a human life.
            </p>
            <p>
              There are no goals, no streaks, and no feeds. Use the current dot to reflect on your present, and mark gold dots to save your cherished memories.
            </p>
          </div>

          <button 
            onClick={onClose}
            className="w-full py-4 md:py-5 bg-neutral-900 dark:bg-white text-white dark:text-black rounded-2xl text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] hover:scale-[1.02] active:scale-95 transition-all shadow-xl"
          >
            I understand
          </button>
        </div>
      </div>
    </div>
  );
};

export default InfoModal;
