import { store } from '../../store/store';
import { startNewRound, typeKey } from '../../store/roundActions';
import { setUrl } from '../../store/slices/routingSlice';
import { removeAllStats } from '../../store/slices/statsSlice';
import { TextMode } from '../../store/slices/roundSlice';
import { mockFakerWords } from '../../setupTests';

beforeEach(() => {
  mockFakerWords.mockReturnValue('ab');
  store.dispatch(removeAllStats());
  store.dispatch(startNewRound(TextMode.words));
});

test('startNewRound clears the round, keeps the mode and opens the typing page', () => {
  store.dispatch(startNewRound(TextMode.numbers));
  store.dispatch(typeKey('1'));
  store.dispatch(setUrl('/recentStats'));

  store.dispatch(startNewRound());
  expect(store.getState().round).toMatchObject({
    mode: 'Numbers',
    position: 0,
    typedCount: 0,
    startTime: 0
  });
  expect(store.getState().routing.pathname).toBe('/');
});

test('typeKey ignores keys that type nothing', () => {
  const before = store.getState().round;
  store.dispatch(typeKey('Shift'));
  expect(store.getState().round).toBe(before);
});

test('finishing a round saves it to localStorage and starts another in the same mode', () => {
  store.dispatch(typeKey('a'));
  mockFakerWords.mockReturnValue('next');
  store.dispatch(typeKey('b'));

  const saved = JSON.parse(localStorage.getItem('recentStats') ?? '');
  expect(saved).toEqual(store.getState().stats.recentStats);
  expect(saved).toEqual([
    {
      mode: 'Words',
      duration: '00:00',
      wpm: expect.any(String),
      acc: '100.00',
      errorRate: '0.00',
      timeDateStamp: expect.stringMatching(/^\d+\/\d+\/\d{4} \d+:\d\d:\d\d\s[AP]M$/)
    }
  ]);
  expect(store.getState().round).toMatchObject({ mode: 'Words', text: 'next', position: 0 });
});

test('the chosen mode and cleared rounds are saved to localStorage', () => {
  store.dispatch(typeKey('a'));
  store.dispatch(typeKey('b'));
  store.dispatch(removeAllStats());
  expect(localStorage.getItem('recentStats')).toBe('[]');

  store.dispatch(startNewRound(TextMode.numbers));
  expect(localStorage.getItem('textOption')).toBe('Numbers');
});
