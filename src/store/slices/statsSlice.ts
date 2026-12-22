import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { readStorage } from '../../services/storage';
import type { TextMode } from './roundSlice';

export interface RecentStat {
  mode: TextMode;
  duration: string;
  wpm: string;
  acc: string;
  errorRate: string;
  timeDateStamp: string;
}

export interface StatState {
  recentStats: RecentStat[];
}

const readRecentStats = (): RecentStat[] => {
  try {
    const saved: unknown = JSON.parse(readStorage('recentStats') ?? '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const initialState: StatState = {
  recentStats: readRecentStats()
};

export const StatsSlice = createSlice({
  name: 'stats',
  initialState,
  reducers: {
    addRecentStat: (state, action: PayloadAction<RecentStat>) => {
      // to place most recent stat first
      state.recentStats.unshift(action.payload);
    },
    removeAllStats: (state) => {
      state.recentStats = [];
    }
  }
});

export const { addRecentStat, removeAllStats } = StatsSlice.actions;

export default StatsSlice.reducer;
