import React from 'react';

export const Skeleton: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`animate-pulse rounded-md bg-[#e8ebe9] ${className}`}
    aria-hidden="true"
  />
);

export const SkeletonCard: React.FC = () => (
  <div className="bio-glass rounded-md p-5 space-y-4">
    <div className="flex items-center justify-between">
      <Skeleton className="h-4 w-20" />
      <Skeleton className="h-4 w-16" />
    </div>
    <Skeleton className="h-5 w-3/4" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-2/3" />
    <div className="pt-2 flex justify-between items-center">
      <Skeleton className="h-4 w-28" />
      <Skeleton className="h-4 w-20" />
    </div>
  </div>
);

export const SkeletonGrid: React.FC<{ count?: number }> = ({ count = 6 }) => (
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export const CardSkeleton = SkeletonCard;

export const StatCardSkeleton: React.FC = () => (
  <div className="bio-glass rounded-md p-5 space-y-3">
    <Skeleton className="h-3 w-24" />
    <Skeleton className="h-8 w-20" />
    <Skeleton className="h-3 w-32" />
  </div>
);

export const TableRowSkeleton: React.FC = () => (
  <div className="flex items-center justify-between border-b border-[#0f1419]/12 px-6 py-4 gap-4">
    <Skeleton className="h-4 w-10" />
    <Skeleton className="h-4 w-40 flex-1" />
    <Skeleton className="h-4 w-16" />
    <Skeleton className="h-4 w-20" />
  </div>
);
