import type { TextState } from '../../store/slices/textSlice';
import { mockFakerWords, mockFakerNumbers } from '../../setupTests';

// the saved option is read when the slice is first loaded, so load a fresh copy
const loadInitialState = (saved: string): TextState => {
  localStorage.setItem('textOption', saved);
  let state!: TextState;
  jest.isolateModules(() => {
    state = require('../../store/slices/textSlice').default(undefined, { type: 'init' });
  });
  return state;
};

beforeEach(() => {
  mockFakerWords.mockReturnValue('fakerWords');
  mockFakerNumbers.mockReturnValue('1234 1234');
});

afterEach(() => {
  localStorage.clear();
});

test('uses a valid saved text option', () => {
  expect(loadInitialState('Numbers')).toMatchObject({ mode: 'Numbers', text: '1234 1234' });
});

test.each(['Nope', '', 'words'])('falls back to Words for the saved value "%s"', (saved) => {
  expect(loadInitialState(saved)).toMatchObject({
    mode: 'Words',
    text: 'fakerWords',
    currentChar: 'f'
  });
});
