import React from 'react';
import type { SeverityType, StatusType } from '../../types';

type BadgeKind = SeverityType | StatusType | 'info';

const badgeStyles: Record<BadgeKind, { wrap: string; dot: string; label: string }> = {
  low: { wrap: 'bg-[#edf7f3] text-[#0d6e4f]', dot: 'bg-[#0d6e4f]', label: 'Low' },
  medium: { wrap: 'bg-[#fef6e7] text-[#9a5b13]', dot: 'bg-[#b77014]', label: 'Medium' },
  high: { wrap: 'bg-[#fff0e6] text-[#b44c14]', dot: 'bg-[#c9591a]', label: 'High' },
  critical: { wrap: 'bg-[#fdeceb] text-[#b42318]', dot: 'bg-[#c8372d]', label: 'Critical' },
  pending: { wrap: 'bg-[#f1f4f6] text-[#3d4c56]', dot: 'bg-[#667782]', label: 'Pending' },
  validated: { wrap: 'bg-[#edf7f3] text-[#0d6e4f]', dot: 'bg-[#0d6e4f]', label: 'Validated' },
  rejected: { wrap: 'bg-[#fdeceb] text-[#b42318]', dot: 'bg-[#c8372d]', label: 'Rejected' },
  info: { wrap: 'bg-[#f1f4f6] text-[#3d4c56]', dot: 'bg-[#667782]', label: 'Info' },
};

interface StatusBadgeProps {
  kind: BadgeKind;
  label?: string;
  pulse?: boolean;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  kind,
  label,
  className = '',
}) => {
  const style = badgeStyles[kind] || badgeStyles.info;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[11px] font-medium ${style.wrap} ${className}`}
    >
      <span className={`inline-block h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      {label || style.label}
    </span>
  );
};
