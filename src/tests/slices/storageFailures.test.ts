import { mockFakerWords } from '../../setupTests';
import { TextMode } from '../../store/slices/textSlice';

// the slices read storage when they are first loaded, so load fresh copies
const loadSlices = async () => {
  vi.resetModules();
  const stats = await import('../../store/slices/statsSlice');
  const text = await import('../../store/slices/textSlice');
  return { stats, text };
};

const blockStorage = () => {
  const blocked = () => {
    throw new Error('blocked');
  };
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
};

beforeEach(() => {
  mockFakerWords.mockReturnValue('fakerWords');
});

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

test.each(['not json', '{}', 'null'])(
  'starts with no rounds when recentStats is "%s"',
  async (saved) => {
    localStorage.setItem('recentStats', saved);
    const { stats } = await loadSlices();
    expect(stats.default(undefined, { type: 'init' }).recentStats).toEqual([]);
  }
);

test('keeps the saved rounds', async () => {
  localStorage.setItem('recentStats', JSON.stringify([{ wpm: '20.00' }]));
  const { stats } = await loadSlices();
  expect(stats.default(undefined, { type: 'init' }).recentStats).toEqual([{ wpm: '20.00' }]);
});

test('works when storage is blocked', async () => {
  blockStorage();
  const { stats, text } = await loadSlices();

  const saved = stats.default(undefined, stats.setRecentStat(TextMode.words));
  expect(saved.recentStats).toHaveLength(1);
  expect(stats.default(saved, stats.removeAllStats()).recentStats).toEqual([]);
  expect(text.default(undefined, text.setText(TextMode.words)).text).toBe('fakerWords');
});
