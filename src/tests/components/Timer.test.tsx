import { act, fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../../store/store';
import { Timer } from '../../components/Timer';
import { startNewRound, typeKey } from '../../store/roundActions';
import { TextMode } from '../../store/slices/roundSlice';
import { currentTime } from '../../services/currentTime';

vi.mock('../../services/currentTime', () => ({
  currentTime: vi.fn()
}));

// the clock starts on the first correct character
const startClock = (time: number) => {
  vi.mocked(currentTime).mockReturnValue(time);
  store.dispatch(typeKey('f'));
};

beforeEach(() => {
  store.dispatch(startNewRound(TextMode.words));
});

afterEach(() => {
  vi.useRealTimers();
});

test('shows the elapsed minutes and seconds', () => {
  vi.useFakeTimers();
  startClock(1000);
  vi.mocked(currentTime).mockReturnValue(66000);
  render(
    <Provider store={store}>
      <Timer />
    </Provider>
  );
  act(() => {
    vi.advanceTimersByTime(1000);
  });
  expect(screen.getByText('01:05')).toBeInTheDocument();
});

test('starts a new round at zero', () => {
  vi.useFakeTimers();
  const now = vi.mocked(currentTime);
  startClock(1000);
  render(
    <Provider store={store}>
      <Timer />
    </Provider>
  );
  now.mockReturnValue(46000);
  act(() => {
    vi.advanceTimersByTime(1000);
  });
  expect(screen.getByText('00:45')).toBeInTheDocument();

  act(() => {
    store.dispatch(startNewRound());
  });
  expect(screen.getByText('00:00')).toBeInTheDocument();

  act(() => {
    startClock(50000);
  });
  expect(screen.getByText('00:00')).toBeInTheDocument();
});

test('catches up as soon as the page is visible again', () => {
  vi.useFakeTimers();
  const now = vi.mocked(currentTime);
  startClock(1000);
  render(
    <Provider store={store}>
      <Timer />
    </Provider>
  );
  now.mockReturnValue(31000);
  fireEvent(document, new Event('visibilitychange'));
  expect(screen.getByText('00:30')).toBeInTheDocument();
});
