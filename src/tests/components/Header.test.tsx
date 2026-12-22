import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { store } from '../../store/store';
import { Header } from '../../components/Header';
import { startNewRound, typeKey } from '../../store/roundActions';

const setup = () =>
  render(
    <Provider store={store}>
      <Header />
    </Provider>
  );

test('renders ad free typing heading', () => {
  setup();
  const heading = screen.getByText(/Ad Free Typing/i);
  expect(heading).toBeInTheDocument();
});

test('renders github icon link', () => {
  setup();
  const link = screen.getByRole('link', { name: 'Github Repo Link' });
  expect(link).toBeInTheDocument();
});

test('renders start over outline icon', () => {
  setup();
  const heading = screen.getByTestId('new-round');
  expect(heading).toBeInTheDocument();
});

test('the header controls can be reached and named by keyboard users', async () => {
  setup();
  for (const name of ['Ad Free Typing', 'View Recent Stats', 'New Round']) {
    await userEvent.tab();
    expect(screen.getByRole('button', { name })).toHaveFocus();
  }
});

test('the stats button opens and closes the recent rounds', () => {
  store.dispatch(startNewRound());
  setup();
  const button = screen.getByRole('button', { name: 'View Recent Stats' });
  fireEvent.click(button);
  expect(store.getState().routing.pathname).toBe('/recentStats');
  fireEvent.click(button);
  expect(store.getState().routing.pathname).toBe('/');
});

test('the New Round button starts the round again', () => {
  store.dispatch(startNewRound());
  store.dispatch(typeKey('f'));
  expect(store.getState().round.position).toBe(1);
  setup();
  fireEvent.click(screen.getByRole('button', { name: 'New Round' }));
  expect(store.getState().round.position).toBe(0);
});

test('links to the credits in a new tab', () => {
  setup();
  const link = screen.getByRole('link', { name: /Credits and licenses/ });
  expect(link).toHaveAttribute('href', '/credits.html');
  expect(link).toHaveAttribute('target', '_blank');
});
