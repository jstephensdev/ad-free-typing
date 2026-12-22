import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../../store/store';
import { Keyboard } from '../../components/Keyboard/Keyboard';
import { Stats } from '../../components/Stats';
import { removeAllStats } from '../../store/slices/statsSlice';
import { startNewRound } from '../../store/roundActions';
import { selectAccuracy } from '../../store/roundSelectors';
import { TextMode } from '../../store/slices/roundSlice';
import { mockFakerWords } from '../../setupTests';

const press = (...keys: string[]) => keys.forEach((key) => fireEvent.keyDown(window, { key }));
const accuracy = () => selectAccuracy(store.getState());

beforeEach(() => {
  mockFakerWords.mockReturnValue('abcd');
  store.dispatch(removeAllStats());
  store.dispatch(startNewRound(TextMode.words));
});

const setup = () =>
  render(
    <Provider store={store}>
      <Stats />
      <Keyboard />
    </Provider>
  );

test('is 100% with no mistakes', () => {
  setup();
  press('a', 'b');
  expect(accuracy()).toBe('100.00');
});

test('drops after a mistake and recovers with correct keys', () => {
  setup();
  press('a', 'x');
  expect(accuracy()).toBe('50.00');
  press('b');
  expect(accuracy()).toBe('66.67');
});

test('counts every wrong key', () => {
  setup();
  press('a', 'x', 'y', 'z');
  expect(accuracy()).toBe('25.00');
});

test('counts mistakes before the first correct key without starting the clock', () => {
  setup();
  press('x');
  expect(screen.getByText('0.00%')).toBeInTheDocument();
  expect(screen.getByText('100.00%')).toHaveClass('error-rate');
  expect(store.getState().round.startTime).toBe(0);
  press('a');
  expect(accuracy()).toBe('50.00');
  expect(store.getState().round.startTime).toBeGreaterThan(0);
});

test('counts the wrong case as a mistake', () => {
  setup();
  press('a', 'B', 'b');
  expect(accuracy()).toBe('66.67');
});

test('is not changed by keys that type nothing', () => {
  setup();
  press('Shift', 'a', 'Backspace', 'Enter', 'CapsLock');
  expect(accuracy()).toBe('100.00');
});

test('is not changed by shortcuts or held keys', () => {
  setup();
  press('a');
  fireEvent.keyDown(window, { key: 'c', metaKey: true });
  fireEvent.keyDown(window, { key: 'c', ctrlKey: true });
  fireEvent.keyDown(window, { key: 'a', repeat: true });
  expect(accuracy()).toBe('100.00');
});

test('saves the accuracy and error rate, then starts the next round fresh', () => {
  setup();
  press('x', 'a', 'b', 'c', 'd');
  expect(store.getState().stats.recentStats[0]).toMatchObject({ acc: '80.00', errorRate: '20.00' });
  expect(accuracy()).toBe('000.00');
  press('a');
  expect(accuracy()).toBe('100.00');
});
