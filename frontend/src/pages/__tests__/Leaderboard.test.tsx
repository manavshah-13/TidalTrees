import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { Leaderboard } from '../Leaderboard';
import { api } from '../../api/client';

vi.mock('../../api/client', () => ({
  api: {
    get: vi.fn(),
  },
}));

describe('Leaderboard', () => {
  it('renders cached indicator when response has cached: true', async () => {
    vi.mocked(api.get).mockResolvedValueOnce({
      data: {
        cached: true,
        total: 1,
        leaderboard: [{ id: 1, username: 'ranger_alpha', points: 500, reports_count: 10 }],
      },
    });
    render(<Leaderboard />);
    await waitFor(() => {
      expect(screen.getByText(/Redis cached/i)).toBeInTheDocument();
    });
  });

  it('renders live indicator when response has cached: false', async () => {
    vi.mocked(api.get).mockResolvedValueOnce({
      data: {
        cached: false,
        total: 1,
        leaderboard: [{ id: 1, username: 'ranger_beta', points: 320, reports_count: 6 }],
      },
    });
    render(<Leaderboard />);
    await waitFor(() => {
      expect(screen.getByText(/Live PostGIS/i)).toBeInTheDocument();
    });
  });
});
