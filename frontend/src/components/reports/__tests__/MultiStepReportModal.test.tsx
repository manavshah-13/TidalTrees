import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MultiStepReportModal } from '../MultiStepReportModal';

describe('MultiStepReportModal', () => {
  it('does not render when closed', () => {
    const { container } = render(<MultiStepReportModal isOpen={false} onClose={vi.fn()} />);
    expect(container.firstChild).toBeNull();
  });

  it('blocks advancing without a title and navigates once filled', () => {
    render(<MultiStepReportModal isOpen={true} onClose={vi.fn()} />);
    expect(screen.getByText(/Submit incident report/i)).toBeInTheDocument();
    expect(screen.getByText(/Step 1 of 4/i)).toBeInTheDocument();

    // Validation blocks empty title
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/incident title/i);

    // Fill title and advance
    fireEvent.change(screen.getByLabelText(/Incident title/i), {
      target: { value: 'Oil sheen near prop roots' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));
    expect(screen.getByText(/Step 2 of 4/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Back/i }));
    expect(screen.getByText(/Step 1 of 4/i)).toBeInTheDocument();
  });
});
