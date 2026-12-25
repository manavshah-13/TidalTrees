import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AiValidation } from '../AiValidation';

vi.mock('react-hot-toast', () => ({
  default: Object.assign(vi.fn(), {
    error: vi.fn(),
    success: vi.fn(),
  }),
}));

describe('AiValidation', () => {
  it('renders the AI Vision Lab header and dropzone prompt', () => {
    render(<AiValidation />);
    expect(screen.getByText(/AI ecological threat inspection/i)).toBeInTheDocument();
    expect(screen.getByText(/Drop mangrove photo to scan/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Choose file/i })).toBeInTheDocument();
  });

  it('disables analysis button until a file is chosen', () => {
    render(<AiValidation />);
    const btn = screen.getByRole('button', { name: /Run Vision Analysis/i });
    expect(btn).toBeDisabled();
  });
});
