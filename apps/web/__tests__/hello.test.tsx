import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import HelloPage from '../app/hello';

describe('HelloPage', () => {
  it('renders hello message', () => {
    render(<HelloPage />);

    expect(screen.getByRole('heading')).toHaveTextContent('Hello, Vitest!');
    expect(screen.getByTestId('greeting')).toBeInTheDocument();
  });
});
