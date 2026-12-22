import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../../store/store';
import { Keyboard } from '../../components/Keyboard/Keyboard';
import { Text } from '../../components/Text';
import { startNewRound } from '../../store/roundActions';
import { TextMode } from '../../store/slices/roundSlice';
import { mockFakerWords } from '../../setupTests';

const start = (text: string) => {
  mockFakerWords.mockReturnValue(text);
  store.dispatch(startNewRound(TextMode.words));
  render(
    <Provider store={store}>
      <Text />
      <Keyboard />
    </Provider>
  );
  return screen.getByRole('textbox', { name: 'Type the text here' });
};

// what a phone keyboard sends when it doesn't report the character
const typeOnPhone = (field: HTMLElement, value: string) => {
  fireEvent.keyDown(field, { key: 'Unidentified', keyCode: 229 });
  fireEvent.change(field, { target: { value } });
};

test('counts characters from a phone keyboard once', () => {
  const field = start('tense words');
  typeOnPhone(field, 't');
  typeOnPhone(field, 'te');
  typeOnPhone(field, 'tex');
  expect(store.getState().round).toMatchObject({ position: 2, typedCount: 3 });
});

test('ignores swiped words', () => {
  const field = start('tense words');
  typeOnPhone(field, 'tense');
  expect(store.getState().round).toMatchObject({ position: 0, typedCount: 0 });
});

test('counts a reported key once and keeps it out of the field', () => {
  const field = start('tense words');
  // fireEvent returns false when the default action is prevented
  expect(fireEvent.keyDown(field, { key: 't', code: 'KeyT' })).toBe(false);
  expect(store.getState().round).toMatchObject({ position: 1, typedCount: 1 });
});

test('leaves a character that is still being composed to the field', () => {
  const field = start('tense words');
  expect(fireEvent.keyDown(field, { key: 't', keyCode: 229 })).toBe(true);
  expect(store.getState().round.typedCount).toBe(0);
});

test('accepts the curly quotes and dashes that phones insert', () => {
  const field = start(`'"-`);
  typeOnPhone(field, '’');
  typeOnPhone(field, '’“');
  expect(store.getState().round).toMatchObject({ position: 2, typedCount: 2 });
});
