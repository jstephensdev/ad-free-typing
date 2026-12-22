import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../../store/store';
import { Text } from '../../components/Text';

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

test('repeats the text to fill the line', () => {
  setup();
  expect(screen.getByLabelText('akerWords')).toHaveTextContent('akerWords fakerWords');
});
