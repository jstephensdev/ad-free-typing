import { act, fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../../store/store';
import { Timer } from '../../components/Timer';
import { resetStats, setStartTime } from '../../store/slices/statsSlice';
import { currentTime } from '../../services/currentTime';

vi.mock('../../services/currentTime', () => ({
  currentTime: vi.fn()
}));

afterEach(() => {
  vi.useRealTimers();
});

test('shows the elapsed minutes and seconds', () => {
  vi.useFakeTimers();
  vi.mocked(currentTime).mockReturnValue(66000);
  store.dispatch(setStartTime(1000));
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
  now.mockReturnValue(1000);
  store.dispatch(setStartTime(1000));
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
    store.dispatch(resetStats());
  });
  expect(screen.getByText('00:00')).toBeInTheDocument();

  act(() => {
    store.dispatch(setStartTime(50000));
  });
  expect(screen.getByText('00:00')).toBeInTheDocument();
});

test('catches up as soon as the page is visible again', () => {
  vi.useFakeTimers();
  const now = vi.mocked(currentTime);
  now.mockReturnValue(1000);
  store.dispatch(setStartTime(1000));
  render(
    <Provider store={store}>
      <Timer />
    </Provider>
  );
  now.mockReturnValue(31000);
  fireEvent(document, new Event('visibilitychange'));
  expect(screen.getByText('00:30')).toBeInTheDocument();
});
