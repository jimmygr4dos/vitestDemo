import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Counter from './Counter';

describe('Counter', () => {
  it('muestra 0 y luego 2 al hacer dos clics', () => {
    render(<Counter />);
    const button = screen.getByRole('button', { name: /count is 0/i });
    expect(button).toHaveTextContent('count is 0');

    fireEvent.click(button);
    fireEvent.click(button);
    expect(button).toHaveTextContent('count is 2');
  });
});
