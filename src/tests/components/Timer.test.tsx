import { act, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../../store/store';
import React from 'react';
import { Timer } from '../../components/Timer';
import { setStartTime } from '../../store/slices/statsSlice';
import { currentTime } from '../../services/currentTime';

jest.mock('../../services/currentTime', () => ({
  currentTime: jest.fn()
}));

afterEach(() => {
  jest.useRealTimers();
});

test('shows the elapsed minutes and seconds', () => {
  jest.useFakeTimers();
  (currentTime as jest.Mock).mockReturnValue(66000);
  store.dispatch(setStartTime(1000));
  render(
    <Provider store={store}>
      <Timer />
    </Provider>
  );
  act(() => {
    jest.advanceTimersByTime(1000);
  });
  expect(screen.getByText('01:05')).toBeInTheDocument();
});
