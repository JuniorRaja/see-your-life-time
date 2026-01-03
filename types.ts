
export type ColorType = 'r' | 'o' | 'g' | 'gold' | 'none';

export type LifeUnit = 'week' | 'month';

export interface DotRecord {
  index: number;
  color: ColorType;
}

export interface UserProfile {
  dob: string; // ISO format
  unit: LifeUnit;
}

export interface Settings {
  remindersEnabled: boolean;
  reminderChannel: 'email' | 'telegram' | 'none';
  contactInfo: string; // email address or telegram handle
  reminderMessage: string; // custom message for notifications
  darkMode: boolean;
  showStats: boolean;
  goldLimit: number;
  hardGoldRule: boolean; // No undo for gold
  showPhases: boolean;
  maxYears: number;
}

export interface AppState {
  profile: UserProfile | null;
  dots: Record<number, ColorType>;
  settings: Settings;
  isLoggedIn: boolean;
}
