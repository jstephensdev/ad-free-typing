import { render, screen } from '@testing-library/react';
import { Footer } from '../../components/Footer';

test('links to the credits in a new tab', () => {
  render(<Footer />);
  const link = screen.getByRole('link', { name: /Credits and licenses/ });
  expect(link).toHaveAttribute('href', '/credits.html');
  expect(link).toHaveAttribute('target', '_blank');
});
