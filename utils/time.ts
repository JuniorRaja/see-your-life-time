
import { WEEKS_PER_YEAR, MONTHS_PER_YEAR } from '../constants';
import { LifeUnit } from '../types';

export const calculateTotalDots = (unit: LifeUnit, maxYears: number): number => {
  return unit === 'week' ? Math.floor(maxYears * WEEKS_PER_YEAR) : maxYears * MONTHS_PER_YEAR;
};

export const getCurrentDotIndex = (dob: string, unit: LifeUnit): number => {
  const birthDate = new Date(dob);
  const now = new Date();
  const diffInMs = now.getTime() - birthDate.getTime();
  
  if (unit === 'week') {
    const diffInWeeks = diffInMs / (1000 * 60 * 60 * 24 * 7);
    return Math.floor(diffInWeeks);
  } else {
    const years = now.getFullYear() - birthDate.getFullYear();
    const months = (years * 12) + (now.getMonth() - birthDate.getMonth());
    return months;
  }
};

export const getDotDateRange = (index: number, dob: string, unit: LifeUnit): string => {
  const birthDate = new Date(dob);
  const startDate = new Date(birthDate);
  
  if (unit === 'week') {
    startDate.setDate(birthDate.getDate() + (index * 7));
    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + 6);
    return `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`;
  } else {
    startDate.setMonth(birthDate.getMonth() + index);
    return startDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }
};

export const formatDetailedTime = (date: Date): string => {
  const pad = (n: number) => n.toString().padStart(2, '0');
  const ms = date.getMilliseconds().toString().padStart(3, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}.${ms}`;
};
