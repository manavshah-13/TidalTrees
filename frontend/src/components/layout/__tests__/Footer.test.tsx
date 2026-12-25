import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Footer } from '../Footer';

describe('Footer', () => {
  it('renders brand identity and platform navigation links', () => {
    const onOpenReportModal = vi.fn();
    render(
      <MemoryRouter>
        <Footer onOpenReportModal={onOpenReportModal} />
      </MemoryRouter>
    );

    expect(screen.getByText(/Command Center/i)).toBeInTheDocument();
    expect(screen.getByText(/Geospatial Map/i)).toBeInTheDocument();
    expect(screen.getByText(/AI Vision Lab/i)).toBeInTheDocument();
    expect(screen.getByText(/Leaderboard/i)).toBeInTheDocument();
  });

  it('calls onOpenReportModal when clicking field observation action', () => {
    const onOpenReportModal = vi.fn();
    render(
      <MemoryRouter>
        <Footer onOpenReportModal={onOpenReportModal} />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /Log a field observation/i }));
    expect(onOpenReportModal).toHaveBeenCalledTimes(1);
  });
});
