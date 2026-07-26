import React, { useState } from 'react';
import {
  RoutineData,
  SAMPLE_CSE_ROUTINE,
  INITIAL_ROUTINE_DATA,
  DayName,
  DaySchedule,
  PeriodSlot,
  TeacherLegendItem
} from './types';
import { useLocalStorage } from './utils/useLocalStorage';
import { useTheme } from './hooks/useTheme';
import { HeaderInfoEditor } from './components/HeaderInfoEditor';
import { DayPeriodInput } from './components/DayPeriodInput';
import { TeacherLegendEditor } from './components/TeacherLegendEditor';
import { RoutinePreview } from './components/RoutinePreview';
import { ExportButton } from './components/ExportButton';
import {
  School,
  Sparkles,
  Eye,
  Edit3,
  HelpCircle,
  GraduationCap,
  Sun,
  Moon
} from 'lucide-react';

export default function App() {
  const [routineData, setRoutineData] = useLocalStorage<RoutineData>('bgctub-routine-data', SAMPLE_CSE_ROUTINE);
  const [mobileTab, setMobileTab] = useState<'form' | 'preview'>('form');
  const { theme, toggleTheme, isDark } = useTheme();

  const handleUpdateHeader = (updated: Partial<RoutineData>) => {
    setRoutineData((prev) => ({
      ...prev,
      ...updated,
    }));
  };

  const handleUpdateDaySchedule = (day: DayName, updatedDay: DaySchedule) => {
    setRoutineData((prev) => ({
      ...prev,
      schedule: {
        ...prev.schedule,
        [day]: updatedDay,
      },
    }));
  };

  const handleUpdatePeriodSlot = (day: DayName, periodId: number, slot: PeriodSlot) => {
    setRoutineData((prev) => {
      const currentDay = prev.schedule[day] || { enabled: true, periods: {} };
      return {
        ...prev,
        schedule: {
          ...prev.schedule,
          [day]: {
            ...currentDay,
            periods: {
              ...currentDay.periods,
              [periodId]: slot,
            },
          },
        },
      };
    });
  };

  const handleUpdateTeachers = (teachers: TeacherLegendItem[]) => {
    setRoutineData((prev) => ({
      ...prev,
      teachers,
    }));
  };

  const handleLoadPreset = (preset: RoutineData) => {
    setRoutineData(JSON.parse(JSON.stringify(preset)));
    setMobileTab('preview');
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to clear all inputs and reset to an empty routine?')) {
      setRoutineData(JSON.parse(JSON.stringify(INITIAL_ROUTINE_DATA)));
      setMobileTab('form');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans pb-16 selection:bg-blue-900 selection:text-white transition-colors duration-200">
      {/* App Navbar / Banner */}
      <header className="bg-slate-900 dark:bg-slate-950 text-white sticky top-0 z-30 shadow-md border-b-2 border-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-900 rounded-sm shadow-sm text-white flex items-center justify-center border border-blue-700">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-black tracking-tight text-white flex items-center gap-2 uppercase">
                BGCTUB Routine Generator
                <span className="text-[10px] uppercase font-black tracking-widest px-2 py-0.5 rounded-2xs bg-blue-900 text-blue-200 border border-blue-700">
                  Print Ready
                </span>
              </h1>
              <p className="text-xs text-slate-300 hidden sm:block">
                Class routine (timetable) builder for BGC Trust University Bangladesh students
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-sm bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer"
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-blue-300" />}
            </button>

            {/* Mobile Tab Switcher */}
            <div className="flex lg:hidden w-full bg-slate-800 p-1 rounded-sm border border-slate-700 text-xs">
              <button
                type="button"
                onClick={() => setMobileTab('form')}
                className={`flex-1 py-2.5 rounded-2xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                  mobileTab === 'form' ? 'bg-blue-900 text-white shadow-xs border border-blue-700' : 'text-slate-300'
                }`}
              >
                <Edit3 className="w-4 h-4" />
                Edit Form & Schedule
              </button>
              <button
                type="button"
                onClick={() => setMobileTab('preview')}
                className={`flex-1 py-2.5 rounded-2xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                  mobileTab === 'preview' ? 'bg-emerald-800 text-white shadow-xs border border-emerald-600' : 'text-slate-300'
                }`}
              >
                <Eye className="w-4 h-4" />
                Live Preview & Export
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Workspace Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="space-y-8">

          {/* EDITOR FORMS */}
          <div className={`w-full ${mobileTab === 'preview' ? 'hidden lg:block' : 'block'}`}>
            
            {/* 1. Header Info Editor */}
            <HeaderInfoEditor
              data={routineData}
              onChange={handleUpdateHeader}
              onLoadPreset={handleLoadPreset}
              onReset={handleReset}
            />

            {/* 2. Day & Period Schedule Editor */}
            <DayPeriodInput
              schedule={routineData.schedule}
              onUpdateDaySchedule={handleUpdateDaySchedule}
              onUpdatePeriodSlot={handleUpdatePeriodSlot}
            />

            {/* 3. Teacher Legend Editor */}
            <TeacherLegendEditor
              teachers={routineData.teachers}
              schedule={routineData.schedule}
              onChange={handleUpdateTeachers}
            />

            {/* Mobile jump to preview button */}
            <div className="block lg:hidden mt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileTab('preview');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-black rounded-sm shadow-md flex items-center justify-center gap-2 border border-emerald-700 uppercase tracking-wide text-xs"
              >
                <Eye className="w-4 h-4" />
                View Timetable & Download Routine
              </button>
            </div>
          </div>

          {/* LIVE PREVIEW & EXPORTS */}
          <div className={`w-full ${mobileTab === 'form' ? 'hidden lg:block' : 'block'}`}>
            
            {/* Export & Download Card Panel */}
            <div className="mb-6">
              <ExportButton
                targetId="routine-export-card"
                fileNamePrefix={`BGCTUB_Routine_${routineData.semester.replace(/\s+/g, '_')}_${routineData.section.replace(/\s+/g, '')}`}
                isDark={isDark}
              />
            </div>

            {/* Live Timetable Preview Card */}
            <div className="bg-white dark:bg-slate-800 rounded-sm shadow-md border border-slate-300 dark:border-slate-700 p-4 sm:p-5 transition-colors duration-200">
              <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  <h2 className="text-base font-black text-slate-800 dark:text-slate-100 uppercase tracking-tight">
                    Live Routine Preview
                  </h2>
                  <span className="text-[10px] bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 px-2 py-0.5 rounded-2xs font-extrabold uppercase tracking-wider border border-emerald-300 dark:border-emerald-700">
                    Real-time
                  </span>
                </div>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 hidden sm:inline">
                  Updates instantly as you type
                </span>
              </div>

              {/* The Landscape Timetable Component */}
              <RoutinePreview data={routineData} />
            </div>

            {/* Helpful instructions / tips card */}
            <div className="mt-6 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-sm p-4 text-xs text-slate-800 dark:text-slate-300 flex items-start gap-3 shadow-2xs transition-colors duration-200">
              <HelpCircle className="w-5 h-5 text-blue-900 dark:text-blue-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-black uppercase tracking-wide text-blue-900 dark:text-blue-400">Pro-Tips for BGC Trust University Students & Class Representatives:</p>
                <ul className="list-disc list-inside space-y-1 text-slate-700 dark:text-slate-400 font-medium">
                  <li>
                    <strong>Color Coding:</strong> Subjects are automatically assigned distinctive pastel colors. All theory and lab periods of the same course will match visually.
                  </li>
                  <li>
                    <strong>OFF DAYS:</strong> Friday is set as an OFF DAY by default. You can toggle Saturday or any other day as an OFF DAY using the checkboxes in the schedule editor.
                  </li>
                  <li>
                    <strong>High-Res PNG & PDF:</strong> Use the <strong>2x (High-Res)</strong> quality option when downloading for crystal clear printing on A4 landscape paper or sharing in WhatsApp/Telegram groups.
                  </li>
                </ul>
              </div>
            </div>

            {/* Mobile jump back to editor button */}
            <div className="block lg:hidden mt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileTab('form');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full py-3 bg-blue-900 hover:bg-blue-950 text-white font-black rounded-sm shadow-md flex items-center justify-center gap-2 border border-blue-800 uppercase tracking-wide text-xs"
              >
                <Edit3 className="w-4 h-4" />
                Back to Edit Form & Schedule
              </button>
            </div>

          </div>
        </div>
      </main>

      {/* Website Footer */}
      <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400 mt-12 py-6 border-t border-slate-800 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs font-medium">
          <p>
            Developed by <span className="text-blue-400 font-black uppercase tracking-wide">Kazi Ahammad Ullah</span>
            <span className="mx-2 text-slate-600">|</span>
            BGC Trust University Bangladesh
          </p>
        </div>
      </footer>
    </div>
  );
}
