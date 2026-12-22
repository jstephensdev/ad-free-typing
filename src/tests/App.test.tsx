import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../store/store';
import { App } from '../App';
import { mockPathname } from '../setupTests';
import ErrorBoundary from '../components/ErrorBoundary';

test('renders App with correct path', () => {
  render(
    <Provider store={store}>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </Provider>
  );
  expect(store.getState().routing.pathname).toBe('/');
  const heading = screen.getByText(/Ad Free Typing/i);
  expect(heading).toBeInTheDocument();
});

const setup = () =>
  render(
    <Provider store={store}>
      <App />
    </Provider>
  );

test('follows the browser back and forward buttons', () => {
  setup();
  mockPathname.mockReturnValue('/recentStats');
  fireEvent.popState(window);
  expect(screen.getByText('Complete a round')).toBeInTheDocument();

  mockPathname.mockReturnValue('/');
  fireEvent.popState(window);
  expect(screen.queryByText('Complete a round')).not.toBeInTheDocument();
});
