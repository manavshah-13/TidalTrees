import React from 'react';

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  maxTilt?: number;
  glowColor?: string;
}

/**
 * Clean flat editorial plate replacing glowing 3D hover cards.
 * Keeps component name for seamless imports across pages.
 */
export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  maxTilt: _maxTilt,
  glowColor: _glowColor,
  ...props
}) => {
  return (
    <div
      className={`tilt-surface bg-[#ffffff] border border-[#0f1419]/14 hover:border-[#0f1419]/35 rounded-md ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
