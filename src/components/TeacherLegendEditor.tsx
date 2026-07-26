import React from 'react';
import { TeacherLegendItem, DaySchedule, DayName, DAYS_OF_WEEK, PeriodSlot } from '../types';
import { Users, Plus, Trash2, Sparkles, UserCheck, Tag } from 'lucide-react';

interface TeacherLegendEditorProps {
  teachers: TeacherLegendItem[];
  schedule: Record<DayName, DaySchedule>;
  onChange: (teachers: TeacherLegendItem[]) => void;
}

export const TeacherLegendEditor: React.FC<TeacherLegendEditorProps> = ({
  teachers,
  schedule,
  onChange,
}) => {
  const handleAddTeacher = () => {
    const newItem: TeacherLegendItem = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 6),
      shortForm: '',
      fullName: '',
      designation: '',
    };
    onChange([...teachers, newItem]);
  };

  const handleRemoveTeacher = (id: string) => {
    onChange(teachers.filter((t) => t.id !== id));
  };

  const handleUpdateTeacher = (id: string, field: keyof TeacherLegendItem, value: string) => {
    onChange(
      teachers.map((t) => {
        if (t.id === id) {
          return {
            ...t,
            [field]: field === 'shortForm' ? value.toUpperCase() : value,
          };
        }
        return t;
      })
    );
  };

  const detectMissingInitials = (): string[] => {
    const usedInitials = new Set<string>();
    DAYS_OF_WEEK.forEach((day) => {
      const dayData = schedule[day];
      if (dayData && dayData.enabled) {
        (Object.values(dayData.periods) as PeriodSlot[]).forEach((slot) => {
          if (slot && slot.active && slot.teacher && slot.teacher.trim()) {
            usedInitials.add(slot.teacher.trim().toUpperCase());
          }
        });
      }
    });

    const legendInitials = new Set(teachers.map((t) => t.shortForm.trim().toUpperCase()));
    const missing: string[] = [];
    usedInitials.forEach((init) => {
      if (!legendInitials.has(init)) {
        missing.push(init);
      }
    });
    return missing;
  };

  const missingInitials = detectMissingInitials();

  const handleAddMissingInitials = () => {
    const newItems: TeacherLegendItem[] = missingInitials.map((init, idx) => ({
      id: `${Date.now()}_missing_${idx}`,
      shortForm: init,
      fullName: '',
      designation: 'Faculty Member',
    }));
    onChange([...teachers, ...newItems]);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-sm shadow-md border border-slate-300 dark:border-slate-700 p-5 mb-6 transition-colors duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b-2 border-slate-200 dark:border-slate-700">
        <div>
          <h2 className="text-base font-black text-slate-800 dark:text-slate-100 uppercase tracking-tight flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-900 dark:text-blue-400" />
            Teacher Legend / Course Teachers
          </h2>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Define initials and full names. This table appears at the bottom of the exported timetable.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {missingInitials.length > 0 && (
            <button
              type="button"
              onClick={handleAddMissingInitials}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-amber-900 dark:text-amber-200 bg-amber-100 dark:bg-amber-900/50 hover:bg-amber-200 dark:hover:bg-amber-800/50 border border-amber-400 dark:border-amber-700 rounded-sm transition-colors cursor-pointer shadow-2xs animate-pulse uppercase tracking-wide truncate max-w-full"
              title="Add teacher initials detected in your period cells"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              + Add {missingInitials.length} Detected Initial{missingInitials.length > 1 ? 's' : ''} ({missingInitials.join(', ')})
            </button>
          )}

          <button
            type="button"
            onClick={handleAddTeacher}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-blue-900 hover:bg-blue-950 border border-blue-800 rounded-sm transition-colors cursor-pointer shadow-2xs uppercase tracking-wide"
          >
            <Plus className="w-4 h-4" />
            Add Teacher
          </button>
        </div>
      </div>

      {teachers.length === 0 ? (
        <div className="p-8 text-center bg-slate-50 dark:bg-slate-700/50 rounded-sm border border-dashed border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-400">
          <UserCheck className="w-10 h-10 mx-auto text-slate-300 dark:text-slate-500 mb-2" />
          <p className="text-sm font-bold text-slate-700 dark:text-slate-200">No teachers added to legend yet</p>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">
            Click "+ Add Teacher" above to add course teachers and their initials.
          </p>
          <button
            type="button"
            onClick={handleAddTeacher}
            className="mt-3 inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-white bg-blue-900 hover:bg-blue-950 border border-blue-800 rounded-sm cursor-pointer uppercase tracking-wide"
          >
            <Plus className="w-3.5 h-3.5" />
            Add First Teacher
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="hidden sm:grid sm:grid-cols-12 gap-3 px-3 py-2 bg-slate-800 dark:bg-slate-900 rounded-sm text-xs font-black text-white uppercase tracking-wider">
            <div className="col-span-3">Short Form (Initials)</div>
            <div className="col-span-5">Teacher Full Name</div>
            <div className="col-span-3">Designation / Department</div>
            <div className="col-span-1 text-right">Action</div>
          </div>

          <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-600">
            {teachers.map((teacher) => (
              <div
                key={teacher.id}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center p-3 bg-slate-50 dark:bg-slate-700/50 hover:bg-white dark:hover:bg-slate-700 rounded-sm border border-slate-300 dark:border-slate-600 transition-all shadow-2xs"
              >
                {/* Short Form */}
                <div className="sm:col-span-3">
                  <label className="block sm:hidden text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
                    Short Form
                  </label>
                  <div className="relative flex items-center">
                    <Tag className="w-3.5 h-3.5 text-blue-900 dark:text-blue-400 absolute left-2.5 pointer-events-none" />
                    <input
                      type="text"
                      value={teacher.shortForm}
                      onChange={(e) => handleUpdateTeacher(teacher.id, 'shortForm', e.target.value)}
                      placeholder="e.g., MRA"
                      className="w-full pl-8 pr-3 py-2 text-xs font-black uppercase border border-slate-300 dark:border-slate-600 rounded-sm focus:ring-1 focus:ring-blue-900 focus:border-blue-900 outline-none bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder:normal-case placeholder:font-normal placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                  </div>
                </div>

                {/* Full Name */}
                <div className="sm:col-span-5">
                  <label className="block sm:hidden text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={teacher.fullName}
                    onChange={(e) => handleUpdateTeacher(teacher.id, 'fullName', e.target.value)}
                    placeholder="e.g., Md. Rakibul Alam"
                    className="w-full px-3 py-2 text-xs font-semibold border border-slate-300 dark:border-slate-600 rounded-sm focus:ring-1 focus:ring-blue-900 focus:border-blue-900 outline-none bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                </div>

                {/* Designation / Dept */}
                <div className="sm:col-span-3">
                  <label className="block sm:hidden text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
                    Designation
                  </label>
                  <input
                    type="text"
                    value={teacher.designation || ''}
                    onChange={(e) => handleUpdateTeacher(teacher.id, 'designation', e.target.value)}
                    placeholder="e.g., Lecturer, CSE"
                    className="w-full px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 rounded-sm focus:ring-1 focus:ring-blue-900 focus:border-blue-900 outline-none bg-white dark:bg-slate-700 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                </div>

                {/* Remove button */}
                <div className="sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleRemoveTeacher(teacher.id)}
                    className="p-2 text-slate-400 dark:text-slate-500 hover:text-red-700 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-sm transition-colors cursor-pointer"
                    title="Remove teacher from legend"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
