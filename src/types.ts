export type DayName = 'Saturday' | 'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';

export const DAYS_OF_WEEK: DayName[] = [
  'Saturday',
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
];

export interface PeriodDefinition {
  id: number;
  label: string;
  time: string;
  startTime: string;
  endTime: string;
}

export const PERIODS: PeriodDefinition[] = [
  { id: 1, label: '1st Period', time: '9:30 - 10:20', startTime: '9:30 AM', endTime: '10:20 AM' },
  { id: 2, label: '2nd Period', time: '10:25 - 11:15', startTime: '10:25 AM', endTime: '11:15 AM' },
  { id: 3, label: '3rd Period', time: '11:20 - 12:10', startTime: '11:20 AM', endTime: '12:10 PM' },
  { id: 4, label: '4th Period', time: '12:15 - 1:05', startTime: '12:15 PM', endTime: '1:05 PM' },
  { id: 5, label: '5th Period', time: '1:10 - 2:00', startTime: '1:10 PM', endTime: '2:00 PM' },
  { id: 6, label: '6th Period', time: '2:05 - 2:55', startTime: '2:05 PM', endTime: '2:55 PM' },
];

export interface PeriodSlot {
  active: boolean;      // If true, class is held. If false, it's a BREAK.
  subject: string;      // e.g. "Data Structures"
  teacher: string;      // e.g. "MRA"
  room?: string;        // e.g. "Room 302"
}

export interface DaySchedule {
  enabled: boolean;     // If false, renders as "OFF DAY"
  periods: Record<number, PeriodSlot>;
}

export interface TeacherLegendItem {
  id: string;
  shortForm: string;    // e.g. "MRA"
  fullName: string;     // e.g. "Md. Rakibul Alam"
  designation?: string; // e.g. "Lecturer, CSE"
}

export interface RoutineData {
  universityName: string;
  department: string;
  semester: string;
  section: string;
  roomNumberGeneral: string;
  effectiveFrom?: string;
  schedule: Record<DayName, DaySchedule>;
  teachers: TeacherLegendItem[];
}

export const createEmptyPeriodSlot = (): PeriodSlot => ({
  active: true,
  subject: '',
  teacher: '',
  room: '',
});

export const createDefaultSchedule = (): Record<DayName, DaySchedule> => {
  const schedule: Partial<Record<DayName, DaySchedule>> = {};
  
  DAYS_OF_WEEK.forEach((day) => {
    // Default weekend in BGCTUB is usually Friday, sometimes Friday & Saturday
    const isOffDay = day === 'Friday';
    const periods: Record<number, PeriodSlot> = {};
    
    PERIODS.forEach((p) => {
      periods[p.id] = {
        active: true,
        subject: '',
        teacher: '',
        room: '',
      };
    });

    schedule[day] = {
      enabled: !isOffDay,
      periods,
    };
  });

  return schedule as Record<DayName, DaySchedule>;
};

export const INITIAL_ROUTINE_DATA: RoutineData = {
  universityName: 'BGC Trust University Bangladesh',
  department: 'Department of Computer Science & Engineering',
  semester: 'Semester 5',
  section: 'Section B',
  roomNumberGeneral: 'Room 402',
  effectiveFrom: 'Fall 2026',
  schedule: createDefaultSchedule(),
  teachers: [
    { id: '1', shortForm: 'MRA', fullName: 'Md. Rakibul Alam', designation: 'Lecturer, CSE' },
    { id: '2', shortForm: 'SNH', fullName: 'Sultana Nasrin Happy', designation: 'Asst. Professor, CSE' },
    { id: '3', shortForm: 'AA', fullName: 'Anisul Aslam', designation: 'Senior Lecturer, CSE' },
    { id: '4', shortForm: 'TH', fullName: 'Taufiqul Hassan', designation: 'Lecturer, CSE' },
  ],
};

// Realistic BGC Trust University Bangladesh sample preset for testing & immediate delight
export const SAMPLE_CSE_ROUTINE: RoutineData = {
  universityName: 'BGC Trust University Bangladesh',
  department: 'Department of Computer Science & Engineering',
  semester: '5th Semester (B.Sc. in CSE)',
  section: 'Section A & B',
  roomNumberGeneral: 'Academic Building - Room 305',
  effectiveFrom: 'July 2026',
  teachers: [
    { id: 't1', shortForm: 'MRA', fullName: 'Md. Rakibul Alam', designation: 'Lecturer' },
    { id: 't2', shortForm: 'SNH', fullName: 'Sultana Nasrin Happy', designation: 'Assistant Professor' },
    { id: 't3', shortForm: 'AA', fullName: 'Anisul Aslam', designation: 'Senior Lecturer' },
    { id: 't4', shortForm: 'MUK', fullName: 'Md. Uddin Khan', designation: 'Associate Professor' },
    { id: 't5', shortForm: 'FAS', fullName: 'Farhana Akter Sathi', designation: 'Lecturer' },
    { id: 't6', shortForm: 'SAI', fullName: 'Syed Amirul Islam', designation: 'Professor & Head' },
  ],
  schedule: {
    Saturday: {
      enabled: false,
      periods: {
        1: { active: false, subject: '', teacher: '' },
        2: { active: false, subject: '', teacher: '' },
        3: { active: false, subject: '', teacher: '' },
        4: { active: false, subject: '', teacher: '' },
        5: { active: false, subject: '', teacher: '' },
        6: { active: false, subject: '', teacher: '' },
      },
    },
    Sunday: {
      enabled: true,
      periods: {
        1: { active: true, subject: 'Data Structures', teacher: 'MRA', room: '305' },
        2: { active: true, subject: 'Data Structures', teacher: 'MRA', room: '305' },
        3: { active: false, subject: '', teacher: '' },
        4: { active: true, subject: 'Operating Systems', teacher: 'SNH', room: '305' },
        5: { active: true, subject: 'Operating Systems Lab', teacher: 'SNH', room: 'Lab 2' },
        6: { active: true, subject: 'Operating Systems Lab', teacher: 'SNH', room: 'Lab 2' },
      },
    },
    Monday: {
      enabled: true,
      periods: {
        1: { active: true, subject: 'Database Management Systems', teacher: 'AA', room: '305' },
        2: { active: true, subject: 'Database Management Systems', teacher: 'AA', room: '305' },
        3: { active: true, subject: 'Numerical Methods', teacher: 'MUK', room: '305' },
        4: { active: false, subject: '', teacher: '' },
        5: { active: true, subject: 'DBMS Lab', teacher: 'AA', room: 'Lab 1' },
        6: { active: true, subject: 'DBMS Lab', teacher: 'AA', room: 'Lab 1' },
      },
    },
    Tuesday: {
      enabled: true,
      periods: {
        1: { active: true, subject: 'Software Engineering', teacher: 'FAS', room: '305' },
        2: { active: true, subject: 'Software Engineering', teacher: 'FAS', room: '305' },
        3: { active: false, subject: '', teacher: '' },
        4: { active: true, subject: 'Data Structures Lab', teacher: 'MRA', room: 'Lab 3' },
        5: { active: true, subject: 'Data Structures Lab', teacher: 'MRA', room: 'Lab 3' },
        6: { active: false, subject: '', teacher: '' },
      },
    },
    Wednesday: {
      enabled: true,
      periods: {
        1: { active: true, subject: 'Numerical Methods', teacher: 'MUK', room: '305' },
        2: { active: true, subject: 'Operating Systems', teacher: 'SNH', room: '305' },
        3: { active: true, subject: 'Database Management Systems', teacher: 'AA', room: '305' },
        4: { active: false, subject: '', teacher: '' },
        5: { active: true, subject: 'Artificial Intelligence', teacher: 'SAI', room: '305' },
        6: { active: true, subject: 'Artificial Intelligence', teacher: 'SAI', room: '305' },
      },
    },
    Thursday: {
      enabled: true,
      periods: {
        1: { active: true, subject: 'Artificial Intelligence Lab', teacher: 'SAI', room: 'AI Lab' },
        2: { active: true, subject: 'Artificial Intelligence Lab', teacher: 'SAI', room: 'AI Lab' },
        3: { active: true, subject: 'Software Engineering', teacher: 'FAS', room: '305' },
        4: { active: false, subject: '', teacher: '' },
        5: { active: true, subject: 'Comprehensive Viva / Quiz', teacher: 'SAI', room: 'Conf Room' },
        6: { active: false, subject: '', teacher: '' },
      },
    },
    Friday: {
      enabled: false,
      periods: {
        1: { active: false, subject: '', teacher: '' },
        2: { active: false, subject: '', teacher: '' },
        3: { active: false, subject: '', teacher: '' },
        4: { active: false, subject: '', teacher: '' },
        5: { active: false, subject: '', teacher: '' },
        6: { active: false, subject: '', teacher: '' },
      },
    },
  },
};
