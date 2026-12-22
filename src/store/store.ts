import { AnyAction, configureStore, ThunkAction } from '@reduxjs/toolkit';
import { writeStorage } from '../services/storage';
import roundReducer from './slices/roundSlice';
import statsReducer from './slices/statsSlice';
import routingRouter, { setWindowLocation } from './slices/routingSlice';

export const store = configureStore({
  reducer: {
    routing: routingRouter,
    stats: statsReducer,
    round: roundReducer
  }
});

// Update URL in the browser when routing state updates in Redux.
store.subscribe(() => {
  const { pathname } = store.getState().routing;
  if (window.location.pathname !== pathname) {
    window.history.pushState(null, '', pathname);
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

// Update Redux if we navigated via browser's back/forward
window.addEventListener('popstate', () => {
  store.dispatch(setWindowLocation(JSON.parse(JSON.stringify(window.location))));
});
