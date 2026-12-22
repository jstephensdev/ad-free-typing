import { AnyAction, configureStore, ThunkAction } from '@reduxjs/toolkit';
import { writeStorage } from '../services/storage';
import roundReducer from './slices/roundSlice';
import statsReducer from './slices/statsSlice';
import routingRouter from './slices/routingSlice';

export const store = configureStore({
  reducer: {
    routing: routingRouter,
    stats: statsReducer,
    round: roundReducer
  }
});

// Save the text option and recent rounds when they change.
let savedMode = store.getState().round.mode;
let savedStats = store.getState().stats.recentStats;
store.subscribe(() => {
  const { round, stats } = store.getState();
  if (round.mode !== savedMode) {
    savedMode = round.mode;
    writeStorage('textOption', savedMode);
  }
  if (stats.recentStats !== savedStats) {
    savedStats = stats.recentStats;
    writeStorage('recentStats', JSON.stringify(savedStats));
  }
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred types: routing, stats, round
export type AppDispatch = typeof store.dispatch;
export type AppThunk = ThunkAction<void, RootState, unknown, AnyAction>;
