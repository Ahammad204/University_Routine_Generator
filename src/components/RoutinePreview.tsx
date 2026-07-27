import React, { forwardRef } from 'react';
import { RoutineData, DAYS_OF_WEEK, PERIODS } from '../types';
import { getSubjectColor } from '../utils/colors';
import { School, MapPin, Calendar, Clock, Coffee, Sparkles } from 'lucide-react';

const formatRoomDisplay = (roomStr?: string) => {
  if (!roomStr || !roomStr.trim()) return null;
  const cleaned = roomStr.trim();
  if (!/room|rm|lab|cr|hall|conf|block|sec|class/i.test(cleaned) && (/^\d/.test(cleaned) || cleaned.length <= 6)) {
    return `Room ${cleaned}`;
  }
  return cleaned;
};

interface RoutinePreviewProps {
  data: RoutineData;
  colorMode?: 'subject' | 'day';
}

export const RoutinePreview = forwardRef<HTMLDivElement, RoutinePreviewProps>(
  ({ data, colorMode = 'subject' }, ref) => {
    const activeDaysCount = DAYS_OF_WEEK.filter((d) => data.schedule[d]?.enabled).length;

    return (
      <div className="bg-slate-200 dark:bg-slate-900 p-2 sm:p-6 rounded-sm border border-slate-300 dark:border-slate-700 overflow-x-auto transition-colors duration-200">
        <div
          ref={ref}
          id="routine-export-card"
          className="min-w-[1020px] bg-white dark:bg-slate-900 p-8 rounded-sm shadow-2xl border border-slate-300 dark:border-slate-700 font-sans text-slate-800 dark:text-slate-200 relative overflow-hidden transition-colors duration-200"
          style={{
            fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif",
          }}
        >
          {/* Top Professional Accent Border */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-black dark:bg-white" />

          {/* Academic Header Banner */}
          <div className="text-center pb-5 mb-8 border-b-2 border-black dark:border-white">
            <div className="flex items-center justify-center gap-2.5 text-black dark:text-white mb-1">
              <School className="w-8 h-8 text-black dark:text-white shrink-0" />
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight uppercase text-black dark:text-white">
                {data.universityName || 'BGC Trust University Bangladesh'}
              </h1>
            </div>

            {data.department && (
              <p className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-300 tracking-wide mb-2.5">
                {data.department}
              </p>
            )}

            {/* Formatted: "Semester: 5 | Section: B" */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 mt-2">
              <p className="text-slate-700 dark:text-slate-300">
                Semester: <span className="font-extrabold text-slate-900 dark:text-white">{data.semester || 'N/A'}</span>
              </p>
              <span className="text-slate-300 dark:text-slate-600">|</span>
              <p className="text-slate-700 dark:text-slate-300">
                Section: <span className="font-extrabold text-slate-900 dark:text-white">{data.section || 'N/A'}</span>
              </p>
              {data.roomNumberGeneral && (
                <>
                  <span className="text-slate-300 dark:text-slate-600">|</span>
                  <p className="text-slate-700 dark:text-slate-300 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 inline text-slate-500 dark:text-slate-400" />
                    Room: <span className="font-extrabold text-slate-900 dark:text-white">{data.roomNumberGeneral}</span>
                  </p>
                </>
              )}
              {data.effectiveFrom && (
                <>
                  <span className="text-slate-300 dark:text-slate-600">|</span>
                  <p className="text-slate-700 dark:text-slate-300 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 inline text-slate-500 dark:text-slate-400" />
                    Session: <span className="font-extrabold text-slate-900 dark:text-white">{data.effectiveFrom}</span>
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Timetable Grid */}
          <div className="overflow-hidden border border-slate-400 dark:border-slate-600 rounded-sm shadow-xs mb-8">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-white dark:bg-black text-black dark:text-white text-[11px]">
                  <th className="border border-slate-700 dark:border-slate-600 py-2.5 px-3 text-center uppercase font-black w-[110px] bg-white dark:bg-black">
                    Day / Time
                  </th>
                  {PERIODS.map((p) => (
                    <th key={p.id} className="border border-slate-700 dark:border-slate-600 px-2 py-2 text-center font-bold">
                      <div className="text-xs uppercase font-black text-black dark:text-white tracking-wide">
                        {p.label}
                      </div>
                      <div className="text-[10px] font-normal text-slate-600 dark:text-slate-400 mt-0.5 flex items-center justify-center gap-1">
                        <Clock className="w-3 h-3 text-slate-500 dark:text-slate-400 inline" />
                        {p.time}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-center divide-y divide-slate-300 dark:divide-slate-600">
                {DAYS_OF_WEEK.map((day, dayIndex) => {
                  const dayData = data.schedule[day];
                  const isEnabled = dayData?.enabled ?? false;

                  return (
                    <tr key={day} className="divide-x divide-slate-300 dark:divide-slate-600 transition-colors bg-white dark:bg-slate-800">
                      {/* Day Name Column */}
                      <td className="border border-slate-300 dark:border-slate-600 py-4 px-3 font-bold text-xs bg-slate-100 dark:bg-slate-700 uppercase text-slate-800 dark:text-slate-200">
                        {day}
                      </td>

                      {/* Period Cells */}
                      {!isEnabled ? (
                        <td
                          colSpan={6}
                          className="border border-slate-300 dark:border-slate-600 py-5 px-4 text-center bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-500 font-bold italic text-xs uppercase"
                        >
                          OFF DAY
                        </td>
                      ) : (
                        PERIODS.map((p, periodIndex) => {
                          const slot = dayData.periods[p.id] || { active: true, subject: '', teacher: '', room: '' };

                          if (!slot.active) {
                            return (
                              <td
                                key={p.id}
                                className="border border-slate-300 dark:border-slate-600 py-4 px-2 text-center bg-slate-50 dark:bg-slate-700/50 text-slate-400 dark:text-slate-500 align-middle"
                              >
                                <div className="flex flex-col items-center justify-center">
                                  <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold tracking-tighter uppercase">
                                    BREAK
                                  </span>
                                </div>
                              </td>
                            );
                          }

                          const hasSubject = slot.subject && slot.subject.trim().length > 0;
                          const hasTeacher = slot.teacher && slot.teacher.trim().length > 0;
                          const roomText = formatRoomDisplay(slot.room);
                          const palette = getSubjectColor(slot.subject, dayIndex, periodIndex);

                          return (
                            <td
                              key={p.id}
                              className="border border-slate-300 dark:border-slate-600 p-1.5 align-top"
                              style={{ minHeight: '110px', height: '110px', minWidth: '150px' }}
                            >
                              <div className={`p-2.5 h-full flex flex-col justify-between rounded-sm ${palette.bg} ${palette.border}`}>
                                {/* Subject Name */}
                                <div className="mb-2 text-left">
                                  {hasSubject ? (
                                    <p className="font-black text-xs sm:text-[13px] leading-snug text-black dark:text-white break-words line-clamp-3">
                                      {slot.subject}
                                    </p>
                                  ) : (
                                    <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 italic">
                                      Unassigned
                                    </p>
                                  )}
                                </div>

                                {/* Teacher Short Form & Room No. */}
                                <div className="mt-auto pt-1.5 text-left border-t border-black/10 dark:border-white/10 flex items-center justify-between">
                                  {hasTeacher || roomText ? (
                                    <div className="text-[11px] font-bold tracking-tight text-black dark:text-white flex flex-nowrap items-center gap-1.5 leading-tight">
                                      {hasTeacher && (
                                        <span className={`font-black uppercase tracking-tight ${palette.text}`}>
                                          {slot.teacher.trim()}
                                        </span>
                                      )}
                                      {hasTeacher && roomText && (
                                        <span className="text-slate-400 font-normal">|</span>
                                      )}
                                      {roomText && (
                                        <span className="font-extrabold text-black dark:text-white whitespace-nowrap">
                                          {roomText}
                                        </span>
                                      )}
                                    </div>
                                  ) : (
                                    <span className="text-[10px] text-slate-400 italic">No teacher</span>
                                  )}
                                </div>
                              </div>
                            </td>
                          );
                        })
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Teacher Legend Footer Table */}
          <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-start gap-4">
            <div className="w-full">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-[10px] sm:text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                  Course Teacher Legend
                </h4>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                  Total Faculty: {data.teachers.length} | Active Days: {activeDaysCount}
                </span>
              </div>

              {data.teachers.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-2">
                  {data.teachers.map((t) => (
                    <div
                      key={t.id}
                      className="flex items-baseline text-xs text-slate-700 dark:text-slate-300 py-1 border-b border-slate-100 dark:border-slate-700"
                    >
                      <span className="font-bold font-mono text-slate-900 dark:text-white w-11 shrink-0 uppercase tracking-wide">
                        {t.shortForm || '???'}
                      </span>
                      <span className="text-slate-600 dark:text-slate-400 truncate font-medium" title={t.fullName}>
                        - {t.fullName || 'Unnamed Teacher'}
                      </span>
                      {t.designation && (
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 ml-1 shrink-0">({t.designation.split(',')[0]})</span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-4 bg-slate-50 dark:bg-slate-800 rounded border border-dashed border-slate-200 dark:border-slate-700 text-xs text-slate-400 dark:text-slate-500 italic">
                  No teachers added to legend. Add teachers in the editor to display their full names and initials here.
                </div>
              )}
            </div>
          </div>

          {/* Bottom Stamp / Signature area */}
          <div className="mt-6 pt-3 border-t border-slate-100 dark:border-slate-700 flex flex-wrap items-center justify-between text-[10px] text-slate-400 dark:text-slate-500">
            <div>
              <span className="font-semibold text-slate-600 dark:text-slate-400">Generated via BGCTUB Routine Hub</span> • Print-ready Landscape Timetable
            </div>
            <div className="font-medium italic">
              BGC Trust University Bangladesh • Academic Session {new Date().getFullYear()}
            </div>
          </div>
          <div className="mt-2 text-center text-[10px] text-slate-500 dark:text-slate-400 font-semibold">
            Developed by                     <span className="text-black dark:text-white font-black uppercase tracking-wide">Kazi Ahammad Ullah</span>
          </div>
        </div>
      </div>
    );
  }
);

RoutinePreview.displayName = 'RoutinePreview';
