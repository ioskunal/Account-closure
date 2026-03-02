import { render, screen } from '@testing-library/react';
import App from './App';

test('renders account closure heading', () => {
  render(<App />);
  const heading = screen.getByText(/close your account/i);
  expect(heading).toBeInTheDocument();
});
