import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { Skeleton, SkeletonCard, SkeletonGrid, StatCardSkeleton } from '../Skeleton';

describe('Skeleton Suite', () => {
  it('renders base Skeleton with custom classes', () => {
    const { container } = render(<Skeleton className="h-6 w-32" />);
    const el = container.firstChild as HTMLElement;
    expect(el).toBeInTheDocument();
    expect(el).toHaveClass('animate-pulse', 'h-6', 'w-32');
  });

  it('renders SkeletonCard and SkeletonGrid', () => {
    const { container } = render(<SkeletonGrid count={3} />);
    expect(container.querySelectorAll('.bio-glass').length).toBe(3);
  });

  it('renders StatCardSkeleton and SkeletonCard individually', () => {
    const { container } = render(
      <>
        <SkeletonCard />
        <StatCardSkeleton />
      </>
    );
    expect(container.querySelectorAll('.bio-glass').length).toBe(2);
  });
});
