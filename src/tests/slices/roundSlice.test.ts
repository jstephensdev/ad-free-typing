import reducer, {
  keyTyped,
  roundStarted,
  RoundState,
  TextMode
} from '../../store/slices/roundSlice';
import { currentTime } from '../../services/currentTime';
import { mockFakerNumbers, mockPhrases } from '../../setupTests';

vi.mock('../../services/currentTime', () => ({
  currentTime: vi.fn()
}));

const newRound: RoundState = {
  mode: TextMode.words,
  text: 'fakerWords',
  position: 0,
  typedCount: 0,
  startTime: 0,
  lastWordTime: 0
};

// types one key per second, starting at 1000
const type = (text: string, keys: string[]): RoundState =>
  keys.reduce<RoundState>(
    (state, key, index) => {
      vi.mocked(currentTime).mockReturnValue((index + 1) * 1000);
      return reducer(state, keyTyped(key));
    },
    { ...newRound, text }
  );

test('should return the initial state', () => {
  expect(reducer(undefined, { type: undefined })).toEqual(newRound);
});

test('roundStarted replaces the round with a new one for the requested mode', () => {
  mockFakerNumbers.mockReturnValue('4321 4321');
  const used = type('ab cd', ['a', 'x', 'b']);
  expect(reducer(used, roundStarted(TextMode.numbers))).toEqual({
    ...newRound,
    mode: 'Numbers',
    text: '4321 4321'
  });
});

test.each([
  [TextMode.phrases, undefined, 'Text, test!'],
  [TextMode.easyPhrases, 'easy', 'test test test']
])('roundStarted builds the text for %s with phrases', (mode, flag, text) => {
  mockPhrases.mockClear();
  mockPhrases.mockImplementation((requested) =>
    requested === 'easy' ? 'test test test' : 'Text, test!'
  );

  expect(reducer(newRound, roundStarted(mode))).toMatchObject({ mode, text });
  expect(mockPhrases.mock.calls[0][0]).toBe(flag);
});

test('a correct key moves forward and starts the clock', () => {
  expect(type('ab cd', ['a'])).toMatchObject({ position: 1, typedCount: 1, startTime: 1000 });
});

test('a wrong key is counted without moving or starting the clock', () => {
  expect(type('ab cd', ['x'])).toMatchObject({ position: 0, typedCount: 1, startTime: 0 });
});

test('later keys do not restart the clock', () => {
  expect(type('ab cd', ['a', 'b']).startTime).toBe(1000);
});

test('records when each word is finished, including the final one', () => {
  expect(type('ab cd', ['a']).lastWordTime).toBe(0);
  expect(type('ab cd', ['a', 'b']).lastWordTime).toBe(2000);
  expect(type('ab cd', ['a', 'b', ' ', 'c']).lastWordTime).toBe(2000);
  expect(type('ab cd', ['a', 'b', ' ', 'c', 'd']).lastWordTime).toBe(5000);
});

test('the same action always gives the same state', () => {
  const start = roundStarted(TextMode.words);
  expect(reducer(newRound, start)).toEqual(reducer(newRound, start));
  const key = keyTyped('f');
  expect(reducer(newRound, key)).toEqual(reducer(newRound, key));
});
