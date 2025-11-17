import { useState, useEffect } from 'react';
import { CheckCircle2, Circle, Calendar, Trophy, Clock } from 'lucide-react';
import { achievements } from '../data/achievements';
import type { Achievement } from '../data/achievements';
import { weeklySchedule } from '../data/schedule';
import { getDayData, saveDayData, getAllDates } from '../lib/storage';

type AchievementWithStatus = Achievement & { completed: boolean };

export function DailyTracker() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [achievementStatus, setAchievementStatus] = useState<AchievementWithStatus[]>([]);
  const [weeklyPoints, setWeeklyPoints] = useState(0);
  const [monthlyPoints, setMonthlyPoints] = useState(0);
  const [isFreeDay, setIsFreeDay] = useState(false);

  useEffect(() => {
    loadDailyData();
    calculatePoints();
  }, [selectedDate]);

  const loadDailyData = () => {
    const dayData = getDayData(selectedDate);
    setIsFreeDay(dayData.isFreeDay);

    const achievementsWithStatus = achievements.map((ach) => ({
      ...ach,
      completed: dayData.achievements[ach.id] || false,
    }));

    setAchievementStatus(achievementsWithStatus);
  };

  const calculatePoints = () => {
    const today = new Date(selectedDate);
    const dayOfWeek = today.getDay();
    const monday = new Date(today);
    monday.setDate(today.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);

    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);

    const allDates = getAllDates();

    let weeklyTotal = 0;
    let monthlyTotal = 0;

    allDates.forEach((date) => {
      const d = new Date(date);
      const dayData = getDayData(date);

      Object.entries(dayData.achievements).forEach(([achId, completed]) => {
        if (completed) {
          const ach = achievements.find((a) => a.id === achId);
          if (ach) {
            if (d >= monday && d <= sunday) {
              weeklyTotal += ach.points;
            }
            if (d >= firstDay && d <= lastDay) {
              monthlyTotal += ach.points;
            }
          }
        }
      });
    });

    setWeeklyPoints(weeklyTotal);
    setMonthlyPoints(monthlyTotal);
  };

  const toggleAchievement = (achievement: Achievement) => {
    const dayData = getDayData(selectedDate);
    const newCompleted = !dayData.achievements[achievement.id];

    dayData.achievements[achievement.id] = newCompleted;
    saveDayData(selectedDate, dayData);

    setAchievementStatus((prev) =>
      prev.map((a) =>
        a.id === achievement.id ? { ...a, completed: newCompleted } : a
      )
    );

    calculatePoints();
  };

  const toggleFreeDay = () => {
    const dayData = getDayData(selectedDate);
    dayData.isFreeDay = !dayData.isFreeDay;
    saveDayData(selectedDate, dayData);
    setIsFreeDay(dayData.isFreeDay);
  };

  const getWeeklyReward = () => {
    if (weeklyPoints === 0) return { title: '', description: '', color: 'text-gray-500' };
    if (weeklyPoints < 15) return { title: '🔴 Shame on you', description: 'Καμία ανταμοιβή', color: 'text-red-500' };
    if (weeklyPoints <= 20) return { title: '🟢 Καλή αρχή', description: 'Long shower + μουσική (home spa style)', color: 'text-green-500' };
    if (weeklyPoints <= 30) return { title: '🟡 Control Mode', description: '🎮 2 ώρες gaming χωρίς διακοπές', color: 'text-yellow-500' };
    return { title: '🔥 Boss Mode', description: 'Μία "free night" χωρίς μέτρηση – ό,τι θέλει', color: 'text-orange-500' };
  };

  const getMonthlyReward = () => {
    if (monthlyPoints === 0) return { title: '', description: '', color: 'text-gray-500' };
    if (monthlyPoints <= 60) return { title: 'Restart December', description: '❌ Κάνε reset – νέα αρχή', color: 'text-red-500' };
    if (monthlyPoints <= 100) return { title: 'Comeback Kid', description: '🎬 Free night χωρίς τύψεις', color: 'text-yellow-500' };
    if (monthlyPoints <= 130) return { title: 'Controlled Mode', description: '🧢 +2 μπύρες οποία μέρα θες', color: 'text-blue-500' };
    if (monthlyPoints <= 160) return { title: 'Boss Mode', description: '🏟️ free day all day, δεν κάνεις τίποτα όλη μερα', color: 'text-green-500' };
    return { title: 'Legend', description: '🎁 αγορά επετειακής φανέλας από όποια ομάδα θες', color: 'text-yellow-400' };
  };

  const weeklyReward = getWeeklyReward();
  const monthlyReward = getMonthlyReward();

  const todayPoints = achievementStatus.filter(a => a.completed).reduce((sum, a) => sum + a.points, 0);

  const dayOfWeek = new Date(selectedDate).getDay();
  const isSunday = dayOfWeek === 0;

  const filteredAchievements = achievementStatus.filter(ach => {
    if (ach.category === 'sunday') return isSunday;
    if (ach.category === 'free_day') return isFreeDay;
    return ach.category === 'daily';
  });

  const schedule = weeklySchedule[dayOfWeek];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      <div className="max-w-6xl mx-auto p-4 pb-20">
        <div className="flex items-center justify-center mb-8 pt-6">
          <Trophy className="w-10 h-10 text-yellow-500 mr-3" />
          <h1 className="text-4xl font-bold">Σύστημα Ανταμοιβών</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <Calendar className="w-6 h-6 text-blue-400 mr-2" />
                <h2 className="text-xl font-semibold">Ημερομηνία</h2>
              </div>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
              />
            </div>

            <div className="flex items-center gap-4 mb-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isFreeDay}
                  onChange={toggleFreeDay}
                  className="w-5 h-5 rounded"
                />
                <span className="text-lg">Free Day</span>
              </label>
              <span className="text-2xl font-bold text-yellow-400">
                Σήμερα: {todayPoints} πόντοι
              </span>
            </div>
          </div>

          <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
            <div className="flex items-center mb-4">
              <Clock className="w-6 h-6 text-green-400 mr-2" />
              <h2 className="text-xl font-semibold">{schedule.dayName}</h2>
            </div>
            <div className="text-lg text-blue-400 font-semibold mb-4">
              "{schedule.subtitle}"
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {schedule.entries.map((entry, idx) => (
                <div key={idx} className="flex gap-3 text-sm">
                  <span className="text-gray-400 whitespace-nowrap">{entry.time}</span>
                  <span className="text-gray-200">→ {entry.activity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-2xl p-6 mb-6 border border-slate-700">
          <h2 className="text-xl font-semibold mb-4">Επιτεύγματα</h2>
          <div className="space-y-3">
            {filteredAchievements.map((achievement) => (
              <button
                key={achievement.id}
                onClick={() => toggleAchievement(achievement)}
                className={`w-full flex items-center justify-between p-4 rounded-lg transition-all ${
                  achievement.completed
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-slate-700 hover:bg-slate-600'
                }`}
              >
                <div className="flex items-center gap-3">
                  {achievement.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  ) : (
                    <Circle className="w-6 h-6 text-gray-400" />
                  )}
                  <span className="text-lg">{achievement.name_greek}</span>
                </div>
                <span className="text-xl font-bold">+{achievement.points}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
            <h2 className="text-xl font-semibold mb-4">Εβδομαδιαία Ανταμοιβή</h2>
            <div className="text-3xl font-bold text-yellow-400 mb-4">
              {weeklyPoints} πόντοι
            </div>
            {weeklyReward.title && (
              <div>
                <div className={`text-lg font-semibold ${weeklyReward.color}`}>
                  {weeklyReward.title}
                </div>
                <div className="text-gray-300 mt-2">{weeklyReward.description}</div>
              </div>
            )}
          </div>

          <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
            <h2 className="text-xl font-semibold mb-4">Μηνιαία Ανταμοιβή</h2>
            <div className="text-3xl font-bold text-yellow-400 mb-4">
              {monthlyPoints} πόντοι
            </div>
            {monthlyReward.title && (
              <div>
                <div className={`text-lg font-semibold ${monthlyReward.color}`}>
                  {monthlyReward.title}
                </div>
                <div className="text-gray-300 mt-2">{monthlyReward.description}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
