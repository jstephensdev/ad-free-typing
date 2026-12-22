import { mockFakerWords } from '../../setupTests';
import { TextMode } from '../../store/slices/textSlice';

// the slices read storage when they are first loaded, so load fresh copies
const loadSlices = () => {
  let stats!: typeof import('../../store/slices/statsSlice');
  let text!: typeof import('../../store/slices/textSlice');
  jest.isolateModules(() => {
    stats = require('../../store/slices/statsSlice');
    text = require('../../store/slices/textSlice');
  });
  return { stats, text };
};

const blockStorage = () => {
  const blocked = () => {
    throw new Error('blocked');
  };
  jest.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
  jest.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
};

beforeEach(() => {
  mockFakerWords.mockReturnValue('fakerWords');
});

afterEach(() => {
  jest.restoreAllMocks();
  localStorage.clear();
});

test.each(['not json', '{}', 'null'])('starts with no rounds when recentStats is "%s"', (saved) => {
  localStorage.setItem('recentStats', saved);
  const { stats } = loadSlices();
  expect(stats.default(undefined, { type: 'init' }).recentStats).toEqual([]);
});

test('keeps the saved rounds', () => {
  localStorage.setItem('recentStats', JSON.stringify([{ wpm: '20.00' }]));
  const { stats } = loadSlices();
  expect(stats.default(undefined, { type: 'init' }).recentStats).toEqual([{ wpm: '20.00' }]);
});

test('works when storage is blocked', () => {
  blockStorage();
  const { stats, text } = loadSlices();

  const saved = stats.default(undefined, stats.setRecentStat(TextMode.words));
  expect(saved.recentStats).toHaveLength(1);
  expect(stats.default(saved, stats.removeAllStats()).recentStats).toEqual([]);
  expect(text.default(undefined, text.setText(TextMode.words)).text).toBe('fakerWords');
});
