import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Contact } from '../Contact';
import { api } from '../../api/client';

vi.mock('../../api/client', () => ({
  api: {
    post: vi.fn().mockResolvedValue({ data: { ok: true } }),
  },
}));

vi.mock('react-hot-toast', () => ({
  default: Object.assign(vi.fn(), {
    error: vi.fn(),
    success: vi.fn(),
  }),
}));

describe('Contact', () => {
  it('renders contact page copy and submits inquiry form', async () => {
    render(<Contact />);
    expect(screen.getByText(/Contact TidalTrees/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: 'Mira' } });
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'mira@example.org' } });
    fireEvent.change(screen.getByLabelText(/Message/i), { target: { value: 'Interested in monitoring.' } });

    fireEvent.click(screen.getByRole('button', { name: /Send Dispatch/i }));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('/api/contact', {
        name: 'Mira',
        email: 'mira@example.org',
        subject: 'Conservation Inquiry',
        message: 'Interested in monitoring.',
      });
    });
  });
});
