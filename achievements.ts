export type Achievement = {
  id: string;
  name_greek: string;
  points: number;
  category: 'daily' | 'free_day' | 'sunday';
};

export const achievements: Achievement[] = [
  { id: 'ach1', name_greek: 'Δεν άναψε τίποτα πριν 21:00', points: 3, category: 'daily' },
  { id: 'ach2', name_greek: '2 Blaze μόνο βράδυ', points: 2, category: 'daily' },
  { id: 'ach3', name_greek: 'Χωρίς μπύρα', points: 2, category: 'daily' },
  { id: 'ach4', name_greek: 'Μαστορέματα/Ασκήσεις', points: 2, category: 'daily' },
  { id: 'ach5', name_greek: 'Μουσική/Ντοκιμαντέρ', points: 1, category: 'daily' },
  { id: 'ach6', name_greek: 'Όχι σκρολ 30\'', points: 2, category: 'daily' },
  { id: 'ach7', name_greek: 'Ύπνος πριν 00:00', points: 1, category: 'daily' },
  { id: 'ach8', name_greek: 'Μόνο 2 μπύρες στο Free Day', points: 3, category: 'free_day' },
  { id: 'ach9', name_greek: 'Καθαρή Κυριακή', points: 5, category: 'sunday' },
];
