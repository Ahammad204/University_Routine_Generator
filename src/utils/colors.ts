export interface PastelPalette {
  name: string;
  bg: string;
  border: string;
  text: string;
  badgeBg: string;
  badgeText: string;
  hexBg: string;
  hexBorder: string;
}

const MONO_PALETTE: PastelPalette = {
  name: 'Monochrome',
  bg: 'bg-white dark:bg-slate-800',
  border: 'border-l-4 border-black dark:border-white',
  text: 'text-black dark:text-white',
  badgeBg: 'bg-white dark:bg-slate-800',
  badgeText: 'text-black dark:text-white',
  hexBg: '#FFFFFF',
  hexBorder: '#000000',
};

const EMPTY_PALETTE: PastelPalette = {
  name: 'Pending',
  bg: 'bg-white dark:bg-slate-800 border-l-4 border-slate-300 dark:border-slate-600',
  border: 'border-l-4 border-slate-300 dark:border-slate-600',
  text: 'text-slate-500 dark:text-slate-400 italic',
  badgeBg: 'bg-slate-200 dark:bg-slate-700',
  badgeText: 'text-slate-700 dark:text-slate-300',
  hexBg: '#F8FAFC',
  hexBorder: '#CBD5E1',
};

/**
 * Returns a monochrome palette for the subject cell.
 * Light theme: black text on white. Dark theme: white text on dark.
 */
export function getSubjectColor(subject: string, dayIndex?: number, periodIndex?: number): PastelPalette {
  if (!subject || !subject.trim()) {
    return EMPTY_PALETTE;
  }
  return MONO_PALETTE;
}
