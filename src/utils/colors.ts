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

export const PASTEL_PALETTES: PastelPalette[] = [
  {
    name: 'Soft Blue',
    bg: 'bg-blue-50/90',
    border: 'border-l-4 border-blue-500',
    text: 'text-blue-950',
    badgeBg: 'bg-blue-100/80',
    badgeText: 'text-blue-800 font-semibold',
    hexBg: '#EFF6FF',
    hexBorder: '#3B82F6',
  },
  {
    name: 'Emerald Green',
    bg: 'bg-emerald-50/90',
    border: 'border-l-4 border-emerald-500',
    text: 'text-emerald-950',
    badgeBg: 'bg-emerald-100/80',
    badgeText: 'text-emerald-800 font-semibold',
    hexBg: '#ECFDF5',
    hexBorder: '#10B981',
  },
  {
    name: 'Warm Coral / Rose',
    bg: 'bg-rose-50/90',
    border: 'border-l-4 border-rose-500',
    text: 'text-rose-950',
    badgeBg: 'bg-rose-100/80',
    badgeText: 'text-rose-800 font-semibold',
    hexBg: '#FFF1F2',
    hexBorder: '#F43F5E',
  },
  {
    name: 'Soft Amber / Gold',
    bg: 'bg-amber-50/90',
    border: 'border-l-4 border-amber-500',
    text: 'text-amber-950',
    badgeBg: 'bg-amber-100/80',
    badgeText: 'text-amber-800 font-semibold',
    hexBg: '#FFFBEB',
    hexBorder: '#F59E0B',
  },
  {
    name: 'Calm Violet / Purple',
    bg: 'bg-violet-50/90',
    border: 'border-l-4 border-violet-500',
    text: 'text-violet-950',
    badgeBg: 'bg-violet-100/80',
    badgeText: 'text-violet-800 font-semibold',
    hexBg: '#F5F3FF',
    hexBorder: '#8B5CF6',
  },
  {
    name: 'Teal Mint',
    bg: 'bg-teal-50/90',
    border: 'border-l-4 border-teal-500',
    text: 'text-teal-950',
    badgeBg: 'bg-teal-100/80',
    badgeText: 'text-teal-800 font-semibold',
    hexBg: '#F0FDFA',
    hexBorder: '#14B8A6',
  },
  {
    name: 'Sky Blue',
    bg: 'bg-sky-50/90',
    border: 'border-l-4 border-sky-500',
    text: 'text-sky-950',
    badgeBg: 'bg-sky-100/80',
    badgeText: 'text-sky-800 font-semibold',
    hexBg: '#F0F9FF',
    hexBorder: '#0EA5E9',
  },
  {
    name: 'Soft Indigo',
    bg: 'bg-indigo-50/90',
    border: 'border-l-4 border-indigo-500',
    text: 'text-indigo-950',
    badgeBg: 'bg-indigo-100/80',
    badgeText: 'text-indigo-800 font-semibold',
    hexBg: '#EEF2FF',
    hexBorder: '#6366F1',
  },
  {
    name: 'Sunset Orange',
    bg: 'bg-orange-50/90',
    border: 'border-l-4 border-orange-500',
    text: 'text-orange-950',
    badgeBg: 'bg-orange-100/80',
    badgeText: 'text-orange-800 font-semibold',
    hexBg: '#FFF7ED',
    hexBorder: '#F97316',
  },
  {
    name: 'Cyan Frost',
    bg: 'bg-cyan-50/90',
    border: 'border-l-4 border-cyan-500',
    text: 'text-cyan-950',
    badgeBg: 'bg-cyan-100/80',
    badgeText: 'text-cyan-800 font-semibold',
    hexBg: '#ECFEFF',
    hexBorder: '#06B6D4',
  },
  {
    name: 'Pink Blossom',
    bg: 'bg-pink-50/90',
    border: 'border-l-4 border-pink-500',
    text: 'text-pink-950',
    badgeBg: 'bg-pink-100/80',
    badgeText: 'text-pink-800 font-semibold',
    hexBg: '#FDF2F8',
    hexBorder: '#EC4899',
  },
  {
    name: 'Lime Crisp',
    bg: 'bg-lime-50/90',
    border: 'border-l-4 border-lime-500',
    text: 'text-lime-950',
    badgeBg: 'bg-lime-100/80',
    badgeText: 'text-lime-800 font-semibold',
    hexBg: '#F7FEE7',
    hexBorder: '#84CC16',
  },
];

/**
 * Assigns a consistent pastel palette based on the subject name.
 * Strips "Lab", "I", "II", etc. to ensure Lecture and Lab of the same subject get harmonious colors if desired,
 * or hashes directly.
 */
export function getSubjectColor(subject: string, dayIndex?: number, periodIndex?: number): PastelPalette {
  if (!subject || !subject.trim()) {
    // Return a default soft neutral if subject is blank
    return {
      name: 'Pending',
      bg: 'bg-slate-50 border-l-4 border-slate-300',
      border: 'border-l-4 border-slate-300',
      text: 'text-slate-600 italic',
      badgeBg: 'bg-slate-200',
      badgeText: 'text-slate-700',
      hexBg: '#F8FAFC',
      hexBorder: '#CBD5E1',
    };
  }

  // Normalize subject name to cluster similar subjects (e.g., "Operating Systems" and "Operating Systems Lab")
  const normalized = subject
    .toLowerCase()
    .replace(/\b(lab|sessional|project|part-i|part-ii|i|ii|iii)\b/g, '')
    .trim();

  let hash = 0;
  for (let i = 0; i < normalized.length; i++) {
    hash = normalized.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  const index = Math.abs(hash) % PASTEL_PALETTES.length;
  return PASTEL_PALETTES[index];
}
