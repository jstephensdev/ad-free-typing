import reducer, { addRecentStat, RecentStat, removeAllStats } from '../../store/slices/statsSlice';
import { TextMode } from '../../store/slices/roundSlice';

const round = (timeDateStamp: string): RecentStat => ({
  mode: TextMode.words,
  duration: '00:05',
  wpm: '20.00',
  acc: '100.00',
  errorRate: '0.00',
  timeDateStamp
});

test('should return the initial state', () => {
  expect(reducer(undefined, { type: undefined })).toEqual({ recentStats: [] });
});

test('addRecentStat puts the newest round first', () => {
  const state = reducer({ recentStats: [round('older')] }, addRecentStat(round('newer')));
  expect(state.recentStats).toEqual([round('newer'), round('older')]);
});

test('removeAllStats removes every round', () => {
  expect(reducer({ recentStats: [round('a'), round('b')] }, removeAllStats())).toEqual({
    recentStats: []
  });
});
