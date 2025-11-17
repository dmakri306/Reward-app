export type DailyData = {
  date: string;
  isFreeDay: boolean;
  achievements: Record<string, boolean>;
};

const STORAGE_KEY = 'reward_system_data';

export const loadData = (): Record<string, DailyData> => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : {};
};

export const saveData = (data: Record<string, DailyData>) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const getDayData = (date: string): DailyData => {
  const allData = loadData();
  return allData[date] || { date, isFreeDay: false, achievements: {} };
};

export const saveDayData = (date: string, data: DailyData) => {
  const allData = loadData();
  allData[date] = data;
  saveData(allData);
};

export const getAllDates = (): string[] => {
  const allData = loadData();
  return Object.keys(allData);
};
