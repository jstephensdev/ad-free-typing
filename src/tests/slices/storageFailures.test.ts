import { mockFakerWords } from '../../setupTests';
import { TextMode } from '../../store/slices/roundSlice';

// the slices read storage when they are first loaded, so load fresh copies
const loadSlices = async () => {
  vi.resetModules();
  const stats = await import('../../store/slices/statsSlice');
  const actions = await import('../../store/roundActions');
  const { store } = await import('../../store/store');
  return { stats, actions, store };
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
  const { stats, actions, store } = await loadSlices();

  store.dispatch(actions.startNewRound(TextMode.numbers));
  expect(store.getState().round.mode).toBe('Numbers');
  store.dispatch(actions.startNewRound(TextMode.words));
  [...'fakerWords'].forEach((key) => store.dispatch(actions.typeKey(key)));
  expect(store.getState().stats.recentStats).toHaveLength(1);
  store.dispatch(stats.removeAllStats());
  expect(store.getState().stats.recentStats).toEqual([]);
});
