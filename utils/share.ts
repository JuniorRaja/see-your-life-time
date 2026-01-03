
import { ColorType, UserProfile, Settings } from '../types';
import { calculateTotalDots, getCurrentDotIndex } from './time';

interface ShareData {
  profile: UserProfile;
  dots: Record<number, ColorType>;
  settings: Settings;
}

export const generateShareImage = async ({ profile, dots, settings }: ShareData): Promise<string> => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const unit = profile.unit;
  const unitsPerYear = unit === 'week' ? 52 : 12;
  const years = settings.maxYears;
  const totalDots = calculateTotalDots(unit, years);
  const currentIndex = getCurrentDotIndex(profile.dob, unit);

  // Layout constants
  const padding = 60;
  const headerHeight = 120;
  const footerHeight = 100;
  const dotSize = unit === 'week' ? 4 : 10;
  const dotGap = unit === 'week' ? 2 : 4;
  
  // Calculate grid
  const cols = unitsPerYear;
  const rows = years;

  const gridWidth = cols * (dotSize + dotGap) - dotGap;
  const gridHeight = rows * (dotSize + dotGap) - dotGap;

  canvas.width = gridWidth + padding * 2;
  canvas.height = gridHeight + headerHeight + footerHeight + padding;

  // Background
  ctx.fillStyle = '#030303';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Header Text: "time and me"
  ctx.fillStyle = '#ffffff';
  ctx.font = '300 32px Inter, sans-serif';
  // Note: Canvas letterSpacing is relatively new, fallback logic
  if ('letterSpacing' in ctx) {
    (ctx as any).letterSpacing = '12px';
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('TIME AND ME', canvas.width / 2, 60);

  // Subtitle
  ctx.font = '400 12px Inter, sans-serif';
  if ('letterSpacing' in ctx) {
    (ctx as any).letterSpacing = '4px';
  }
  ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.fillText('A REFLECTION OF EXISTENCE', canvas.width / 2, 95);

  // Draw Dots
  const startX = padding;
  const startY = headerHeight + padding / 2;

  for (let year = 0; year < years; year++) {
    for (let u = 0; u < unitsPerYear; u++) {
      const absoluteIndex = year * unitsPerYear + u;
      const x = startX + u * (dotSize + dotGap);
      const y = startY + year * (dotSize + dotGap);

      const colorKey = dots[absoluteIndex] || 'none';
      const isFuture = absoluteIndex > currentIndex;
      const isCurrent = absoluteIndex === currentIndex;

      // Color mapping matching app theme
      let color = '#262626'; // Default (none)
      if (isFuture) {
        color = '#171717'; 
      } else {
        if (colorKey === 'g') color = '#10b981';
        if (colorKey === 'o') color = '#fb923c';
        if (colorKey === 'r') color = '#f43f5e';
        if (colorKey === 'gold') color = '#fbbf24';
      }

      ctx.beginPath();
      ctx.arc(x + dotSize / 2, y + dotSize / 2, dotSize / 2, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      if (isCurrent) {
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  // Footer Stats
  const statsY = canvas.height - footerHeight / 2 - 20;
  const goldCount = Object.values(dots).filter(c => c === 'gold').length;
  const livedPercent = Math.round((currentIndex / totalDots) * 100);

  ctx.font = 'bold 10px Inter, sans-serif';
  if ('letterSpacing' in ctx) {
    (ctx as any).letterSpacing = '4px';
  }
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  
  const statsText = `${livedPercent}% LIVED  •  ${goldCount} GOLD MOMENTS`;
  ctx.fillText(statsText.toUpperCase(), canvas.width / 2, statsY);

  return canvas.toDataURL('image/png');
};
