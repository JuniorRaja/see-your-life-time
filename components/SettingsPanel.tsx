
import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { MAX_YEARS_LIMIT } from '../constants';
import { generateShareImage } from '../utils/share';
import { getCurrentDotIndex } from '../utils/time';

const SettingsPanel: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { settings, updateSettings, profile, setProfile, hardDelete, logout, dots } = useApp();
  const [isSharing, setIsSharing] = useState(false);
  const [testNotificationPreview, setTestNotificationPreview] = useState<string | null>(null);

  if (!isOpen) return null;

  const exportData = () => {
    const data = {
      unit: profile?.unit || 'week',
      dots: Object.entries(dots).map(([i, c]) => ({ i: parseInt(i), c }))
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `see-your-life-history.json`;
    a.click();
  };

  const handleShare = async () => {
    if (!profile) return;
    setIsSharing(true);
    try {
      const dataUrl = await generateShareImage({ profile, dots, settings });
      const link = document.createElement('a');
      link.download = 'time-and-me.png';
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to generate share image", err);
    } finally {
      setIsSharing(false);
    }
  };

  const generateTestNotification = () => {
    if (!profile) return;
    const currentIdx = getCurrentDotIndex(profile.dob, profile.unit);
    const baseUrl = window.location.origin + window.location.pathname;
    const message = settings.reminderMessage.replace('{unit}', profile.unit);

    if (settings.reminderChannel === 'email') {
      const emailContent = `
        Subject: Your Life Reflection - ${profile.unit === 'week' ? 'Week' : 'Month'}ly Check-in
        
        ${message}
        
        Options:
        - [Bright] (${baseUrl}?dot=${currentIdx}&status=g)
        - [Okay] (${baseUrl}?dot=${currentIdx}&status=o)
        - [Hard] (${baseUrl}?dot=${currentIdx}&status=r)
        
        Marking gold must be done on the web app.
      `;
      setTestNotificationPreview(emailContent);
    } else if (settings.reminderChannel === 'telegram') {
      const tgContent = `
        Telegram to @${settings.contactInfo}:
        
        ${message}
        
        [Bright] [Okay] [Hard]
        (Links will be sent as inline buttons in the actual bot)
      `;
      setTestNotificationPreview(tgContent);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex justify-end">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full md:w-[400px] md:max-w-[400px] bg-white dark:bg-neutral-950 h-full shadow-2xl border-l border-neutral-100 dark:border-neutral-900 flex flex-col animate-in slide-in-from-right duration-500">
        <div className="p-6 md:p-8 border-b border-neutral-100 dark:border-neutral-900 flex justify-between items-center">
          <h2 className="text-[11px] font-bold tracking-[0.5em] uppercase opacity-40">Settings</h2>
          <button onClick={onClose} className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition-colors text-neutral-500">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-10 md:space-y-12 no-scrollbar">
          {/* Display Toggles */}
          <section className="space-y-6">
            <h3 className="text-[9px] uppercase tracking-[0.4em] font-black opacity-20">Display</h3>
            <div className="space-y-4">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm font-medium text-neutral-400">Show Statistics</span>
                <input
                  type="checkbox"
                  checked={settings.showStats}
                  onChange={(e) => updateSettings({ showStats: e.target.checked })}
                  className="w-10 h-5 appearance-none bg-neutral-800 rounded-full relative transition-all cursor-pointer checked:bg-white before:content-[''] before:absolute before:w-4 before:h-4 before:bg-neutral-400 before:rounded-full before:top-0.5 before:left-0.5 before:transition-transform checked:before:translate-x-5 checked:before:bg-black"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm font-medium text-neutral-400">Show Phases</span>
                <input
                  type="checkbox"
                  checked={settings.showPhases}
                  onChange={(e) => updateSettings({ showPhases: e.target.checked })}
                  className="w-10 h-5 appearance-none bg-neutral-800 rounded-full relative transition-all cursor-pointer checked:bg-white before:content-[''] before:absolute before:w-4 before:h-4 before:bg-neutral-400 before:rounded-full before:top-0.5 before:left-0.5 before:transition-transform checked:before:translate-x-5 checked:before:bg-black"
                />
              </label>
            </div>
          </section>

          {/* Perspective Settings */}
          <section className="space-y-6">
            <h3 className="text-[9px] uppercase tracking-[0.4em] font-black opacity-20">Perspective</h3>
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] text-neutral-500 uppercase tracking-widest">Max Age: {settings.maxYears} Years</label>
                <input
                  type="range"
                  min="30"
                  max={MAX_YEARS_LIMIT}
                  value={settings.maxYears}
                  onChange={(e) => updateSettings({ maxYears: parseInt(e.target.value) })}
                  className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-neutral-300"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => profile && setProfile({ ...profile, unit: 'week' })}
                  className={`py-3 md:py-4 rounded-xl text-[10px] font-bold tracking-widest uppercase transition-all border ${profile?.unit === 'week' ? 'bg-white text-black border-white shadow-lg' : 'border-neutral-800 text-neutral-500'}`}
                >
                  Weeks
                </button>
                <button
                  onClick={() => profile && setProfile({ ...profile, unit: 'month' })}
                  className={`py-3 md:py-4 rounded-xl text-[10px] font-bold tracking-widest uppercase transition-all border ${profile?.unit === 'month' ? 'bg-white text-black border-white shadow-lg' : 'border-neutral-800 text-neutral-500'}`}
                >
                  Months
                </button>
              </div>
            </div>
          </section>

          {/* Notifications Section */}
          <section className="space-y-6">
            <h3 className="text-[9px] uppercase tracking-[0.4em] font-black opacity-20">Notifications</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-2">
                {['None', 'Email', 'Telegram'].map((channel) => (
                  <button
                    key={channel}
                    onClick={() => updateSettings({ reminderChannel: channel.toLowerCase() as any, remindersEnabled: channel !== 'None' })}
                    className={`text-center py-2 px-1 rounded-lg text-[9px] font-bold uppercase tracking-wider border transition-all ${settings.reminderChannel === channel.toLowerCase() ? 'border-black dark:border-white bg-black dark:bg-white text-white dark:text-black' : 'border-neutral-200 dark:border-neutral-800 text-neutral-500'}`}
                  >
                    {channel}
                  </button>
                ))}
              </div>

              {settings.reminderChannel !== 'none' && (
                <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="space-y-1">
                    <label className="text-[9px] text-neutral-500 uppercase tracking-widest ml-1">Contact Info</label>
                    <input
                      type="text"
                      placeholder={settings.reminderChannel === 'email' ? "Enter email address" : "Enter Telegram handle"}
                      value={settings.contactInfo}
                      onChange={(e) => updateSettings({ contactInfo: e.target.value })}
                      className="w-full bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-neutral-400"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] text-neutral-500 uppercase tracking-widest ml-1">Custom Message</label>
                    <textarea
                      placeholder="Customize your reminder..."
                      value={settings.reminderMessage}
                      onChange={(e) => updateSettings({ reminderMessage: e.target.value })}
                      rows={3}
                      className="w-full bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-neutral-400 resize-none"
                    />
                    <p className="text-[8px] text-neutral-400 italic ml-1">Use {'{unit}'} as a placeholder for week/month.</p>
                  </div>

                  <button
                    onClick={generateTestNotification}
                    className="w-full py-3 border border-neutral-200 dark:border-neutral-800 rounded-xl text-[9px] font-bold uppercase tracking-[0.2em] text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors"
                  >
                    Send Test Reflection
                  </button>

                  <p className="text-[10px] text-neutral-500 font-light leading-relaxed">
                    We'll send a {profile?.unit}ly reflection prompt. Clicking choices in the message updates your chronicle.
                    <br /><span className="italic mt-1 block opacity-60">Gold dots must still be marked manually on web.</span>
                  </p>
                </div>
              )}
            </div>
          </section>

          <section className="pt-8 border-t border-neutral-100 dark:border-neutral-900 space-y-3">
            <button
              onClick={handleShare}
              disabled={isSharing}
              className="w-full flex items-center justify-between py-4 px-5 bg-black dark:bg-white text-white dark:text-black rounded-xl transition-all group disabled:opacity-50 shadow-lg"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.3em]">{isSharing ? 'Generating...' : 'Share Summary Image'}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
            </button>
            <div className="flex flex-col gap-1">
              <button onClick={exportData} className="w-full text-left py-2 px-4 text-[10px] font-bold uppercase tracking-[0.3em] text-neutral-500 hover:text-black dark:hover:text-white transition-colors">
                Export JSON History
              </button>
              <button
                onClick={logout}
                className="w-full text-left py-2 px-4 text-[10px] font-bold uppercase tracking-[0.3em] text-neutral-500 hover:text-black dark:hover:text-white transition-colors"
              >
                Sign Out
              </button>
              <button
                onClick={() => { if (confirm("Erase all data?")) hardDelete(); }}
                className="w-full text-left py-2 px-4 text-[10px] font-bold uppercase tracking-[0.3em] text-rose-500 hover:text-rose-400 transition-colors"
              >
                Hard Delete All
              </button>
            </div>
          </section>

          <footer className="pt-6 text-center opacity-10">
            <p className="text-[9px] uppercase tracking-[0.6em] font-black">Mors Vincit Omnia</p>
          </footer>
        </div>
      </div>

      {/* Test Notification Preview Overlay */}
      {testNotificationPreview && (
        <div className="fixed inset-0 z-[300] bg-black/40 backdrop-blur-md flex items-center justify-center p-6 overflow-y-auto">
          <div className="bg-white dark:bg-neutral-900 rounded-[2rem] w-full max-w-sm p-8 space-y-6 shadow-2xl animate-in fade-in zoom-in-95">
            <div className="space-y-2">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-400">Notification Preview</h4>
              <pre className="whitespace-pre-wrap font-mono text-[10px] md:text-xs text-neutral-600 dark:text-neutral-300 bg-neutral-50 dark:bg-black p-4 rounded-2xl border border-neutral-100 dark:border-neutral-800 leading-relaxed max-h-60 overflow-y-auto">
                {testNotificationPreview}
              </pre>
            </div>
            <button
              onClick={() => setTestNotificationPreview(null)}
              className="w-full py-4 bg-black dark:bg-white text-white dark:text-black rounded-xl text-[10px] font-bold uppercase tracking-[0.2em]"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPanel;
