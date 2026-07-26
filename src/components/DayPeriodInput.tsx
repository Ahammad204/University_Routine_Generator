import React, { useState } from 'react';
import { DayName, DAYS_OF_WEEK, DaySchedule, PERIODS, PeriodSlot } from '../types';
import { getSubjectColor } from '../utils/colors';
import { 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  Coffee, 
  BookOpen, 
  User, 
  MapPin, 
  Copy, 
  Trash2, 
  ChevronDown, 
  ChevronRight,
  Sparkles,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';

interface DayPeriodInputProps {
  schedule: Record<DayName, DaySchedule>;
  onUpdateDaySchedule: (day: DayName, updated: DaySchedule) => void;
  onUpdatePeriodSlot: (day: DayName, periodId: number, slot: PeriodSlot) => void;
}

export const DayPeriodInput: React.FC<DayPeriodInputProps> = ({
  schedule,
  onUpdateDaySchedule,
  onUpdatePeriodSlot,
}) => {
  const [selectedDay, setSelectedDay] = useState<DayName>('Sunday');
  const [expandAll, setExpandAll] = useState<boolean>(false);

  const handleToggleDayEnabled = (day: DayName, e: React.MouseEvent) => {
    e.stopPropagation();
    const current = schedule[day];
    onUpdateDaySchedule(day, {
      ...current,
      enabled: !current.enabled,
    });
  };

  const handleCopyDaySchedule = (sourceDay: DayName) => {
    const targetDays = DAYS_OF_WEEK.filter((d) => d !== sourceDay && schedule[d].enabled);
    if (targetDays.length === 0) {
      alert('No other active days to copy to. Enable another day first!');
      return;
    }
    
    const sourceIdx = DAYS_OF_WEEK.indexOf(sourceDay);
    const nextActive = targetDays.find((d) => DAYS_OF_WEEK.indexOf(d) > sourceIdx) || targetDays[0];
    
    if (confirm(`Copy all 6 periods from ${sourceDay} to ${nextActive}?`)) {
      onUpdateDaySchedule(nextActive, JSON.parse(JSON.stringify(schedule[sourceDay])));
    }
  };

  const handleClearDay = (day: DayName) => {
    const current = schedule[day];
    const clearedPeriods: Record<number, PeriodSlot> = {};
    PERIODS.forEach((p) => {
      clearedPeriods[p.id] = { active: false, subject: '', teacher: '', room: '' };
    });
    onUpdateDaySchedule(day, { ...current, periods: clearedPeriods });
  };

  const handleSetAllActive = (day: DayName) => {
    const current = schedule[day];
    const activePeriods: Record<number, PeriodSlot> = {};
    PERIODS.forEach((p) => {
      const existing = current.periods[p.id] || { subject: '', teacher: '', room: '' };
      activePeriods[p.id] = { ...existing, active: true };
    });
    onUpdateDaySchedule(day, { ...current, periods: activePeriods });
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-sm shadow-md border border-slate-300 dark:border-slate-700 p-5 mb-6 transition-colors duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b-2 border-slate-200 dark:border-slate-700">
        <div>
          <h2 className="text-base font-black text-slate-800 dark:text-slate-100 uppercase tracking-tight flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-900 dark:text-blue-400" />
            Class Schedule & Periods
          </h2>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Select academic days and configure subjects, teachers, and breaks for each period.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setExpandAll(!expandAll)}
            className="px-3 py-1.5 text-xs font-bold bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 rounded-sm border border-slate-300 dark:border-slate-600 transition-colors cursor-pointer flex items-center gap-1.5 uppercase tracking-wide"
          >
            {expandAll ? <ToggleRight className="w-4 h-4 text-blue-900 dark:text-blue-400" /> : <ToggleLeft className="w-4 h-4 text-slate-500 dark:text-slate-400" />}
            {expandAll ? 'Collapse to Tabs' : 'Show All Days'}
          </button>
        </div>
      </div>

      {/* Day Selector Tabs */}
      {!expandAll && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-6 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-600">
          {DAYS_OF_WEEK.map((day) => {
            const isSelected = selectedDay === day;
            const isEnabled = schedule[day]?.enabled ?? false;

            return (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-sm text-xs font-black uppercase tracking-wide whitespace-nowrap transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-blue-900 text-white border-blue-900 shadow-sm'
                    : isEnabled
                    ? 'bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-600 hover:bg-slate-200 dark:hover:bg-slate-600'
                    : 'bg-slate-50 dark:bg-slate-700/50 text-slate-400 dark:text-slate-500 border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <span
                  onClick={(e) => handleToggleDayEnabled(day, e)}
                  title={isEnabled ? 'Click to mark as OFF DAY' : 'Click to enable class day'}
                  className="p-1.5 rounded hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                >
                  {isEnabled ? (
                    <CheckCircle2 className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-blue-900 dark:text-blue-400'}`} />
                  ) : (
                    <XCircle className={`w-4 h-4 ${isSelected ? 'text-white/70' : 'text-slate-400 dark:text-slate-500'}`} />
                  )}
                </span>
                <span>{day}</span>
                {!isEnabled && (
                  <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded-2xs ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-600 text-slate-500 dark:text-slate-400'
                  }`}>
                    OFF
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Render Day Editors */}
      <div className="space-y-6">
        {DAYS_OF_WEEK.filter((day) => expandAll || day === selectedDay).map((day) => {
          const dayData = schedule[day] || { enabled: true, periods: {} };
          const isEnabled = dayData.enabled;

          return (
            <div
              key={day}
              className={`rounded-sm border transition-all ${
                isEnabled
                  ? 'border-slate-300 dark:border-slate-600 bg-slate-50/50 dark:bg-slate-700/30 shadow-2xs'
                  : 'border-slate-200 dark:border-slate-600 bg-slate-100/60 dark:bg-slate-700/20 opacity-80'
              }`}
            >
              {/* Day Section Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-white dark:bg-slate-800 rounded-t-sm border-b-2 border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={(e) => handleToggleDayEnabled(day, e)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wide cursor-pointer transition-all ${
                      isEnabled
                        ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-900 dark:text-emerald-300 border border-emerald-400 dark:border-emerald-700 hover:bg-emerald-200 dark:hover:bg-emerald-800/50'
                        : 'bg-slate-200 dark:bg-slate-600 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-500 hover:bg-slate-300 dark:hover:bg-slate-500'
                    }`}
                  >
                    {isEnabled ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" /> : <XCircle className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />}
                    {isEnabled ? 'Active Class Day' : 'OFF DAY (Weekend/Holiday)'}
                  </button>
                  <h3 className="text-sm font-black text-slate-800 dark:text-slate-100 uppercase tracking-wide">{day}</h3>
                  {!isEnabled && (
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium italic">
                      Entire row will render as an "OFF DAY" cell in the routine table.
                    </span>
                  )}
                </div>

                {isEnabled && (
                  <div className="flex items-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => handleSetAllActive(day)}
                      className="px-2.5 py-1.5 font-bold text-blue-900 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-800/30 border border-blue-300 dark:border-blue-700 rounded-sm transition-colors cursor-pointer uppercase tracking-wider text-xs"
                      title="Set all 6 periods as active classes"
                    >
                      All Active
                    </button>
                    <button
                      type="button"
                      onClick={() => handleClearDay(day)}
                      className="px-2.5 py-1.5 font-bold text-amber-900 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/30 hover:bg-amber-200 dark:hover:bg-amber-800/30 border border-amber-300 dark:border-amber-700 rounded-sm transition-colors cursor-pointer uppercase tracking-wider text-xs"
                      title="Set all periods as BREAK"
                    >
                      All Break
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopyDaySchedule(day)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 font-bold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-600 hover:bg-slate-200 dark:hover:bg-slate-500 border border-slate-300 dark:border-slate-500 rounded-sm transition-colors cursor-pointer uppercase tracking-wider text-xs"
                      title="Copy this day's schedule to another day"
                    >
                      <Copy className="w-3 h-3" />
                      Copy to Next
                    </button>
                  </div>
                )}
              </div>

              {/* Periods Grid */}
              {isEnabled ? (
                <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {PERIODS.map((p) => {
                    const slot = dayData.periods[p.id] || { active: true, subject: '', teacher: '', room: '' };
                    const palette = getSubjectColor(slot.subject);

                    return (
                      <div
                        key={p.id}
                        className={`p-3.5 rounded-sm border transition-all flex flex-col justify-between ${
                          slot.active
                            ? 'bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 shadow-2xs hover:border-blue-900 dark:hover:border-blue-500'
                            : 'bg-slate-100/80 dark:bg-slate-600/30 border-slate-300 dark:border-slate-600 border-dashed'
                        }`}
                      >
                        {/* Period Header */}
                        <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-200 dark:border-slate-600">
                          <div>
                            <span className="text-xs font-black text-slate-800 dark:text-slate-100 uppercase tracking-wide">{p.label}</span>
                            <span className="ml-2 text-[11px] font-semibold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-600 px-2 py-0.5 rounded-2xs border border-slate-200 dark:border-slate-500">
                              {p.time}
                            </span>
                          </div>

                          <label className="flex items-center gap-1.5 cursor-pointer select-none">
                            <input
                              type="checkbox"
                              checked={slot.active}
                              onChange={(e) =>
                                onUpdatePeriodSlot(day, p.id, {
                                  ...slot,
                                  active: e.target.checked,
                                })
                              }
                              className="w-4 h-4 text-blue-900 rounded-2xs border-slate-300 dark:border-slate-500 focus:ring-blue-900 cursor-pointer"
                            />
                            <span className={`text-xs font-bold uppercase tracking-tight ${slot.active ? 'text-blue-900 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500'}`}>
                              {slot.active ? 'Class Held' : 'Break / Free'}
                            </span>
                          </label>
                        </div>

                        {/* Period Content */}
                        {slot.active ? (
                          <div className="space-y-2.5">
                            {/* Subject Name */}
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1 uppercase tracking-wider">
                                  <BookOpen className="w-3 h-3 text-blue-900 dark:text-blue-400" />
                                  Subject Name
                                </label>
                                {slot.subject.trim() && (
                                  <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${palette.badgeBg} ${palette.badgeText}`}>
                                    {palette.name}
                                  </span>
                                )}
                              </div>
                              <input
                                type="text"
                                value={slot.subject}
                                onChange={(e) =>
                                  onUpdatePeriodSlot(day, p.id, {
                                    ...slot,
                                    subject: e.target.value,
                                  })
                                }
                                placeholder="e.g., Data Structures"
                                className="w-full px-2.5 py-1.5 text-xs font-bold border border-slate-300 dark:border-slate-600 rounded-sm focus:ring-1 focus:ring-blue-900 focus:border-blue-900 outline-none transition-all bg-slate-50 dark:bg-slate-600 focus:bg-white dark:focus:bg-slate-500 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 placeholder:font-normal"
                              />
                            </div>

                            {/* Teacher Short Form & Room No. */}
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1 uppercase tracking-wider">
                                  <User className="w-3 h-3 text-blue-900 dark:text-blue-400" />
                                  Teacher Short Form
                                </label>
                                <input
                                  type="text"
                                  value={slot.teacher}
                                  onChange={(e) =>
                                    onUpdatePeriodSlot(day, p.id, {
                                      ...slot,
                                      teacher: e.target.value.toUpperCase(),
                                    })
                                  }
                                  placeholder="e.g., MRA"
                                  className="w-full px-2.5 py-1.5 text-xs font-black border border-slate-300 dark:border-slate-600 rounded-sm focus:ring-1 focus:ring-blue-900 focus:border-blue-900 outline-none transition-all bg-slate-50 dark:bg-slate-600 focus:bg-white dark:focus:bg-slate-500 text-slate-900 dark:text-white uppercase placeholder:text-slate-400 dark:placeholder:text-slate-500 placeholder:font-normal placeholder:normal-case"
                                />
                              </div>

                              <div>
                                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1 uppercase tracking-wider">
                                  <MapPin className="w-3 h-3 text-blue-900 dark:text-blue-400" />
                                  Room No.
                                </label>
                                <input
                                  type="text"
                                  value={slot.room || ''}
                                  onChange={(e) =>
                                    onUpdatePeriodSlot(day, p.id, {
                                      ...slot,
                                      room: e.target.value,
                                    })
                                  }
                                  placeholder="e.g., 301, Lab-2, CR-4A"
                                  className="w-full px-2.5 py-1.5 text-xs font-bold border border-slate-300 dark:border-slate-600 rounded-sm focus:ring-1 focus:ring-blue-900 focus:border-blue-900 outline-none transition-all bg-slate-50 dark:bg-slate-600 focus:bg-white dark:focus:bg-slate-500 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 placeholder:font-normal"
                                />
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center py-5 text-slate-400 dark:text-slate-500 bg-slate-100/50 dark:bg-slate-600/20 rounded-sm border border-dashed border-slate-300 dark:border-slate-600">
                            <Coffee className="w-6 h-6 mb-1 text-slate-400 dark:text-slate-500" />
                            <span className="text-xs font-black tracking-wider uppercase text-slate-500 dark:text-slate-400">Break Period</span>
                            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">No class assigned</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-8 flex flex-col items-center justify-center text-center text-slate-500 dark:text-slate-400 bg-slate-100/30 dark:bg-slate-700/20">
                  <XCircle className="w-10 h-10 text-slate-300 dark:text-slate-600 mb-2" />
                  <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300">This day is marked as an OFF DAY</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mt-1 font-medium">
                    In the final routine, the entire row for {day} will be rendered as a single merged, shaded cell reading "OFF DAY".
                  </p>
                  <button
                    type="button"
                    onClick={(e) => handleToggleDayEnabled(day, e)}
                    className="mt-3 px-3 py-1.5 text-xs font-bold text-white bg-blue-900 hover:bg-blue-950 rounded-sm border border-blue-800 transition-colors cursor-pointer uppercase tracking-wide"
                  >
                    Enable Classes on {day}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
