import React from 'react';
import { RoutineData, SAMPLE_CSE_ROUTINE, INITIAL_ROUTINE_DATA, createDefaultSchedule } from '../types';
import { School, BookOpen, Users, Building2, Calendar, Sparkles, RotateCcw } from 'lucide-react';

interface HeaderInfoEditorProps {
  data: RoutineData;
  onChange: (updated: Partial<RoutineData>) => void;
  onLoadPreset: (preset: RoutineData) => void;
  onReset: () => void;
}

export const HeaderInfoEditor: React.FC<HeaderInfoEditorProps> = ({
  data,
  onChange,
  onLoadPreset,
  onReset,
}) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-sm shadow-md border border-slate-300 dark:border-slate-700 p-5 mb-6 transition-colors duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-4 border-b-2 border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-900 text-white rounded-sm border border-blue-800">
            <School className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-black text-slate-800 dark:text-slate-100 uppercase tracking-tight">Routine Header & Academic Info</h2>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Set the semester, section, and department details shown at the top of your exported timetable.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onLoadPreset(SAMPLE_CSE_ROUTINE)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-white bg-blue-900 hover:bg-blue-950 border border-blue-800 rounded-sm transition-colors cursor-pointer shadow-2xs uppercase tracking-wide"
            title="Load a realistic BGC Trust University Bangladesh CSE routine"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Load Sample CSE Routine
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-red-700 bg-slate-100 dark:bg-slate-700 hover:bg-red-50 border border-slate-300 dark:border-slate-600 hover:border-red-300 rounded-sm transition-colors cursor-pointer uppercase tracking-wide"
            title="Clear all routine inputs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Semester Input */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5 uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5 text-blue-900 dark:text-blue-400" />
            Semester
          </label>
          <input
            type="text"
            value={data.semester}
            onChange={(e) => onChange({ semester: e.target.value })}
            placeholder="e.g., Semester 5 or 5th Semester"
            className="w-full px-3 py-2 text-sm border border-slate-300 dark:border-slate-600 rounded-sm focus:ring-1 focus:ring-blue-900 focus:border-blue-900 outline-none transition-all bg-slate-50 dark:bg-slate-700 focus:bg-white dark:focus:bg-slate-600 text-slate-800 dark:text-white font-semibold placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
        </div>

        {/* Section Input */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5 uppercase tracking-wider">
            <Users className="w-3.5 h-3.5 text-blue-900 dark:text-blue-400" />
            Section
          </label>
          <input
            type="text"
            value={data.section}
            onChange={(e) => onChange({ section: e.target.value })}
            placeholder="e.g., Section B or Section A & B"
            className="w-full px-3 py-2 text-sm border border-slate-300 dark:border-slate-600 rounded-sm focus:ring-1 focus:ring-blue-900 focus:border-blue-900 outline-none transition-all bg-slate-50 dark:bg-slate-700 focus:bg-white dark:focus:bg-slate-600 text-slate-800 dark:text-white font-semibold placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
        </div>

        {/* Department Input */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5 uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5 text-blue-900 dark:text-blue-400" />
            Department / Program
          </label>
          <input
            type="text"
            value={data.department}
            onChange={(e) => onChange({ department: e.target.value })}
            placeholder="e.g., Department of CSE"
            className="w-full px-3 py-2 text-sm border border-slate-300 dark:border-slate-600 rounded-sm focus:ring-1 focus:ring-blue-900 focus:border-blue-900 outline-none transition-all bg-slate-50 dark:bg-slate-700 focus:bg-white dark:focus:bg-slate-600 text-slate-800 dark:text-white font-semibold placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
        </div>

        {/* Room / Effective Date Input */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5 uppercase tracking-wider">
            <Calendar className="w-3.5 h-3.5 text-blue-900 dark:text-blue-400" />
            Effective Session / Room
          </label>
          <input
            type="text"
            value={data.roomNumberGeneral || ''}
            onChange={(e) => onChange({ roomNumberGeneral: e.target.value })}
            placeholder="e.g., Room 402 / Fall 2026"
            className="w-full px-3 py-2 text-sm border border-slate-300 dark:border-slate-600 rounded-sm focus:ring-1 focus:ring-blue-900 focus:border-blue-900 outline-none transition-all bg-slate-50 dark:bg-slate-700 focus:bg-white dark:focus:bg-slate-600 text-slate-800 dark:text-white font-semibold placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
        </div>
      </div>
    </div>
  );
};
