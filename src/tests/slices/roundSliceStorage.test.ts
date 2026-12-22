import type { RoundState } from '../../store/slices/roundSlice';
import { mockFakerWords, mockFakerNumbers } from '../../setupTests';

// the saved option is read when the slice is first loaded, so load a fresh copy
const loadInitialState = async (saved: string): Promise<RoundState> => {
  localStorage.setItem('textOption', saved);
  vi.resetModules();
  const { default: reducer } = await import('../../store/slices/roundSlice');
  return reducer(undefined, { type: 'init' });
};

beforeEach(() => {
  mockFakerWords.mockReturnValue('fakerWords');
  mockFakerNumbers.mockReturnValue('1234 1234');
});

afterEach(() => {
  localStorage.clear();
});

test('uses a valid saved text option', async () => {
  expect(await loadInitialState('Numbers')).toMatchObject({ mode: 'Numbers', text: '1234 1234' });
});

test.each(['Nope', '', 'words'])('falls back to Words for the saved value "%s"', async (saved) => {
  expect(await loadInitialState(saved)).toMatchObject({
    mode: 'Words',
    text: 'fakerWords',
    position: 0
  });
});
