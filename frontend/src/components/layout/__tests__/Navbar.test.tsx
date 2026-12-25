import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Navbar } from '../Navbar';

describe('Navbar', () => {
  it('renders navigation links and triggers report/auth modals', () => {
    const onOpenReportModal = vi.fn();
    const onOpenAuthModal = vi.fn();

    render(
      <MemoryRouter>
        <Navbar
          onOpenReportModal={onOpenReportModal}
          onOpenAuthModal={onOpenAuthModal}
        />
      </MemoryRouter>
    );

    expect(screen.getByText('Command')).toBeInTheDocument();
    expect(screen.getByText('Map')).toBeInTheDocument();
    expect(screen.getByText('AI Lab')).toBeInTheDocument();
    expect(screen.getByText('Community')).toBeInTheDocument();
    expect(screen.getByText('Leaderboard')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Report Threat/i }));
    expect(onOpenReportModal).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));
    expect(onOpenAuthModal).toHaveBeenCalledTimes(1);
  });
});
