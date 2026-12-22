import { fireEvent, render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../../store/store';
import React from 'react';
import { Keyboard } from '../../components/Keyboard/Keyboard';
import { setText, TextMode } from '../../store/slices/textSlice';
import { mockFakerWords } from '../../setupTests';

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
