import { act, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../../store/store';
import { Text } from '../../components/Text';
import { startNewRound, typeKey } from '../../store/roundActions';
import { TextMode } from '../../store/slices/roundSlice';

const setup = () => {
  render(
    <Provider store={store}>
      <Text />
    </Provider>
  );
};

test('renders current char', () => {
  setup();
  const currentChar = screen.getByLabelText('f');
  expect(currentChar).toBeInTheDocument();
});

test('renders outgoing char', () => {
  setup();
  const outgoingChars = screen.getByLabelText('akerWords');
  expect(outgoingChars).toBeInTheDocument();
});

test('renders incoming char', () => {
  setup();
  const incomingChars = screen.getByLabelText('');
  expect(incomingChars).toBeInTheDocument();
});

test('shows the whole text once, so upcoming words can be read ahead', () => {
  setup();
  expect(document.querySelector('.text-lines')).toHaveTextContent(/^fakerWords$/);
});

test('marks the current character after a mistake until the next round', () => {
  store.dispatch(startNewRound(TextMode.words));
  setup();
  expect(document.querySelector('.mistake')).not.toBeInTheDocument();
  act(() => {
    store.dispatch(typeKey('x'));
  });
  expect(document.querySelector('.mistake')).toHaveTextContent('f');
  act(() => {
    store.dispatch(startNewRound());
  });
  expect(document.querySelector('.mistake')).not.toBeInTheDocument();
});
