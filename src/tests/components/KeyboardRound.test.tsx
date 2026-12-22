import { fireEvent, render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../../store/store';
import React from 'react';
import { Keyboard } from '../../components/Keyboard/Keyboard';
import { setText, TextMode } from '../../store/slices/textSlice';
import { mockFakerWords } from '../../setupTests';
import { currentTime } from '../../services/currentTime';
import { removeAllStats } from '../../store/slices/statsSlice';
import { setUrl } from '../../store/slices/routingSlice';

jest.mock('../../services/currentTime', () => ({
  currentTime: jest.fn()
}));

test('ends the round on the last correct character', () => {
  mockFakerWords.mockReturnValue('ab');
  store.dispatch(setText(TextMode.words));
  render(
    <Provider store={store}>
      <Keyboard />
    </Provider>
  );

  fireEvent.keyDown(window, { key: 'a' });
  expect(store.getState().stats.recentStats).toHaveLength(0);

  fireEvent.keyDown(window, { key: 'b' });
  expect(store.getState().stats.recentStats).toHaveLength(1);
  expect(store.getState().stats.recentStats[0].acc).toBe('100.00');
  expect(store.getState().routing.pathname).toBe('/recentStats');
});

test('counts the final word and times the round to its last character', () => {
  const now = currentTime as jest.Mock;
  store.dispatch(removeAllStats());
  store.dispatch(setUrl('/'));
  mockFakerWords.mockReturnValue('ab cd');
  store.dispatch(setText(TextMode.words));
  render(
    <Provider store={store}>
      <Keyboard />
    </Provider>
  );

  ['a', 'b', ' ', 'c', 'd'].forEach((key, index) => {
    now.mockReturnValue(1000 + index * 15000);
    fireEvent.keyDown(window, { key });
  });

  // 2 words in 60 seconds, from the first keypress to the last
  expect(store.getState().stats.recentStats[0]).toMatchObject({ duration: '01:00', wpm: '2.00' });
});
