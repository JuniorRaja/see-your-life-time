
export const MAX_YEARS_DEFAULT = 90;
export const MAX_YEARS_LIMIT = 100;
export const WEEKS_PER_YEAR = 52.1786; // More accurate average
export const MONTHS_PER_YEAR = 12;
export const MAX_GOLD_DOTS = 30;

export const LIFE_PHASES = [
  { label: 'Baby', start: 0, end: 2 },
  { label: 'Childhood', start: 3, end: 12 },
  { label: 'Teens', start: 13, end: 19 },
  { label: '20s', start: 20, end: 29 },
  { label: '30s', start: 30, end: 39 },
  { label: '40s', start: 40, end: 49 },
  { label: '50s', start: 50, end: 59 },
  { label: '60s', start: 60, end: 69 },
  { label: '70s', start: 70, end: 79 },
  { label: '80s', start: 80, end: 89 },
  { label: '90s+', start: 90, end: 120 },
];

export const TIME_QUOTES = [
  "Time is the longest distance between two places.",
  "The two most powerful warriors are patience and time.",
  "Time is what we want most, but what we use worst.",
  "Time stays long enough for anyone who will use it.",
  "The only reason for time is so that everything doesn't happen at once.",
  "Lost time is never found again.",
  "Time is a created thing.",
  "Time flies over us, but leaves its shadow behind.",
  "Your time is limited, so don't waste it.",
  "Time is the most valuable thing a man can spend.",
  "Better three hours too soon than a minute too late.",
  "Time is a storm in which we are all lost.",
  "The way we spend our time defines who we are.",
  "Time is a great teacher.",
  "Life is what happens while you are making other plans."
];

export const COLORS = {
  r: 'bg-rose-300 dark:bg-rose-400',
  o: 'bg-orange-300 dark:bg-orange-300',
  g: 'bg-emerald-300 dark:bg-emerald-400',
  gold: 'bg-amber-300 dark:bg-amber-400 animate-gold-glow',
  none: 'bg-neutral-100 dark:bg-neutral-800',
  future: 'border border-neutral-400 dark:border-neutral-500',
  current: 'ring-[1.5px] md:ring-2 ring-neutral-800 dark:ring-neutral-200 animate-pulse-subtle'
};
