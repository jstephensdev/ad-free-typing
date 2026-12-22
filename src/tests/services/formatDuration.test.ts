import { formatDuration } from '../../services/formatDuration';

test.each([
  [0, '00:00'],
  [999, '00:00'],
  [5000, '00:05'],
  [59999, '00:59'],
  [60000, '01:00'],
  [754000, '12:34'],
  [3600000, '60:00']
])('formats %i ms as %s', (ms, expected) => {
  expect(formatDuration(ms)).toBe(expected);
});
