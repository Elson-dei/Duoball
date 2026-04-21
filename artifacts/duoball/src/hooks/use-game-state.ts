import { useState, useEffect } from 'react';
import { Difficulty } from '../data/questions';

interface GameStats {
  xp: number;
  highestLevel: Difficulty | null;
  bestScores: Record<Difficulty, number>;
  totalQuestions: number;
  totalCorrect: number;
  longestStreak: number;
  currentStreak: number;
}

const DEFAULT_STATS: GameStats = {
  xp: 0,
  highestLevel: null,
  bestScores: { rookie: 0, pro: 0, legend: 0, goat: 0 },
  totalQuestions: 0,
  totalCorrect: 0,
  longestStreak: 0,
  currentStreak: 0,
};

export function useGameState() {
  const [stats, setStats] = useState<GameStats>(() => {
    try {
      const saved = localStorage.getItem('duoball_stats');
      if (saved) {
        return { ...DEFAULT_STATS, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.error('Failed to parse stats from localStorage', e);
    }
    return DEFAULT_STATS;
  });

  useEffect(() => {
    localStorage.setItem('duoball_stats', JSON.stringify(stats));
  }, [stats]);

  const updateStats = (updates: Partial<GameStats>) => {
    setStats((prev) => ({ ...prev, ...updates }));
  };

  const recordQuizResult = (level: Difficulty, score: number, questionsAnswered: number, correctAnswers: number) => {
    setStats((prev) => {
      const newXp = prev.xp + score * 10; // 10 XP per point
      const newBestScore = Math.max(prev.bestScores[level], score);
      
      const difficultyOrder: Difficulty[] = ['rookie', 'pro', 'legend', 'goat'];
      const currentHighestIdx = prev.highestLevel ? difficultyOrder.indexOf(prev.highestLevel) : -1;
      const levelIdx = difficultyOrder.indexOf(level);
      const newHighestLevel = levelIdx > currentHighestIdx && score >= 7 ? level : prev.highestLevel;

      return {
        ...prev,
        xp: newXp,
        highestLevel: newHighestLevel,
        bestScores: { ...prev.bestScores, [level]: newBestScore },
        totalQuestions: prev.totalQuestions + questionsAnswered,
        totalCorrect: prev.totalCorrect + correctAnswers,
      };
    });
  };

  const updateStreak = (isCorrect: boolean) => {
    setStats((prev) => {
      const newStreak = isCorrect ? prev.currentStreak + 1 : 0;
      return {
        ...prev,
        currentStreak: newStreak,
        longestStreak: Math.max(prev.longestStreak, newStreak),
      };
    });
  };

  return { stats, updateStats, recordQuizResult, updateStreak };
}
