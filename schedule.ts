export type ScheduleEntry = {
  time: string;
  activity: string;
};

export type DaySchedule = {
  dayName: string;
  subtitle: string;
  entries: ScheduleEntry[];
};

export const weeklySchedule: Record<number, DaySchedule> = {
  0: {
    dayName: 'ΚΥΡΙΑΚΗ',
    subtitle: 'Soft Mode',
    entries: [
      { time: '10:00 - 14:00', activity: 'BLAZE' },
      { time: '11:00 - 20:00', activity: 'Ελεύθερη/Δράση/Δημιουργικότητα' },
      { time: '21:00 - 23:00', activity: 'BLAZE' },
    ],
  },
  1: {
    dayName: 'ΔΕΥΤΕΡΑ',
    subtitle: 'Restart Day',
    entries: [
      { time: '08:30 - 16:30', activity: 'Δουλειά' },
      { time: '17:00 - 17:30', activity: 'Βόλτα σκύλων' },
      { time: '17:30 - 19:00', activity: 'Φαγητό & Χαλάρωση' },
      { time: '19:00 - 20:30', activity: 'Μαστόρεμα / DIY' },
      { time: '20:30 - 21:00', activity: 'Βόλτα σκύλων' },
      { time: '21:00 - 23:00', activity: 'BLAZE (χωρίς μπύρα)' },
    ],
  },
  2: {
    dayName: 'ΤΡΙΤΗ',
    subtitle: 'Focus Day',
    entries: [
      { time: '08:30 - 16:30', activity: 'Δουλειά' },
      { time: '16:30 - 17:00', activity: 'Βόλτα σκύλων' },
      { time: '17:00 - 18:00', activity: 'Φαγητό & Χαλάρωση' },
      { time: '18:00 - 19:00', activity: 'Άσκηση' },
      { time: '19:00 - 20:30', activity: 'Μουσικό & Φαγητό' },
      { time: '20:30 - 21:00', activity: 'Βόλτα σκύλων' },
      { time: '21:00 - 23:00', activity: 'BLAZE' },
    ],
  },
  3: {
    dayName: 'ΤΕΤΑΡΤΗ',
    subtitle: 'Skill Day',
    entries: [
      { time: '08:30 - 16:30', activity: 'Δουλειά' },
      { time: '16:30 - 17:00', activity: 'Βόλτα σκύλων' },
      { time: '17:00 - 17:30', activity: 'Φαγητό' },
      { time: '17:30 - 19:00', activity: 'Μαστόρεμα/Άσκηση/Τέχνη' },
      { time: '19:00 - 20:30', activity: 'Ντοκιμαντέρ / Μουσική' },
      { time: '20:30 - 21:00', activity: 'Βόλτα σκύλων' },
      { time: '21:00 - 23:00', activity: 'BLAZE' },
    ],
  },
  4: {
    dayName: 'ΠΕΜΠΤΗ',
    subtitle: 'Free Day #1',
    entries: [
      { time: '08:30 - 16:30', activity: 'Δουλειά' },
      { time: '17:00 - 17:30', activity: 'Βόλτα σκύλων' },
      { time: '17:30 - 19:00', activity: 'Φαγητό & Χαλάρωση' },
      { time: '19:00 - 20:30', activity: 'Μαστόρεμα &' },
      { time: '20:30 - 21:00', activity: 'Βόλτα σκύλων' },
      { time: '21:00 - 23:00', activity: 'Συνέλευση & BLAZE (+ μπύρα)' },
    ],
  },
  5: {
    dayName: 'ΠΑΡΑΣΚΕΥΗ',
    subtitle: 'Control Test Day',
    entries: [
      { time: '08:30 - 16:30', activity: 'Δουλειά' },
      { time: '17:00 - 17:30', activity: 'Βόλτα σκύλων' },
      { time: '17:30 - 19:00', activity: 'Φαγητό & Χαλάρωση' },
      { time: '19:00 - 20:30', activity: 'Μαστόρεμα / Μουσική' },
      { time: '20:30 - 21:00', activity: 'Βόλτα σκύλων' },
      { time: '21:00 - 23:00', activity: 'BLAZE (με μπύρα)' },
    ],
  },
  6: {
    dayName: 'ΣΑΒΒΑΤΟ',
    subtitle: 'Free Day #2',
    entries: [
      { time: '10:00 - 12:00', activity: 'Ξύπνημα + καφές (+BLAZE)' },
      { time: '12:00 - 13:00', activity: 'Βόλτα σκύλων' },
      { time: '13:30 - 20:00', activity: 'Γήπεδο / Video games (+Blaze)' },
      { time: '20:30 - 21:00', activity: 'Βόλτα σκύλων' },
      { time: '21:00 - 23:00', activity: 'BLAZE' },
    ],
  },
};
