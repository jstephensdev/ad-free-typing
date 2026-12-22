import { RootState, store } from '../../store/store';
import { RoundState } from '../../store/slices/roundSlice';
import {
  selectAccuracy,
  selectCurrentChar,
  selectErrorRate,
  selectIncomingChars,
  selectOutgoingChars,
  selectProgress,
  selectWpm
} from '../../store/roundSelectors';

const withRound = (round: Partial<RoundState>): RootState => {
  const state = store.getState();
  return { ...state, round: { ...state.round, text: 'ab cd', ...round } };
};

test.each([
  [0, '', 'a', 'b cd', 0],
  [2, 'ab', ' ', 'cd', 40],
  [5, 'ab cd', '', '', 100]
])('splits the text at position %i', (position, outgoing, current, incoming, progress) => {
  const state = withRound({ position });
  expect(selectOutgoingChars(state)).toBe(outgoing);
  expect(selectCurrentChar(state)).toBe(current);
  expect(selectIncomingChars(state)).toBe(incoming);
  expect(selectProgress(state)).toBe(progress);
});

test.each([
  [0, 0, '000.00', '000.00'],
  [0, 1, '0.00', '100.00'],
  [2, 3, '66.67', '33.33'],
  [3, 3, '100.00', '0.00']
])('with %i of %i keys correct, accuracy is %s', (position, typedCount, acc, errorRate) => {
  const state = withRound({ position, typedCount });
  expect(selectAccuracy(state)).toBe(acc);
  expect(selectErrorRate(state)).toBe(errorRate);
});

test.each([
  ['before a word is finished', { position: 1, startTime: 1000, lastWordTime: 0 }, '00.00'],
  ['after one word in 30 seconds', { position: 2, startTime: 1000, lastWordTime: 31000 }, '2.00'],
  ['partway through the next word', { position: 4, startTime: 1000, lastWordTime: 31000 }, '2.00'],
  ['at the end of the text', { position: 5, startTime: 1000, lastWordTime: 61000 }, '2.00'],
  [
    'when the first word is a single letter',
    { text: 'a bc', position: 1, startTime: 1000, lastWordTime: 1000 },
    '00.00'
  ]
])('WPM %s', (_, round, wpm) => {
  expect(selectWpm(withRound(round))).toBe(wpm);
});
