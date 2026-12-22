import { act, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../../store/store';
import React from 'react';
import { Timer } from '../../components/Timer';
import { setStartTime } from '../../store/slices/statsSlice';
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
