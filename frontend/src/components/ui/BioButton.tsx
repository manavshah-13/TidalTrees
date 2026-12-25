import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BioButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#0d6e4f] text-white border border-[#0d6e4f] hover:bg-[#09533b] hover:border-[#09533b]',
  secondary:
    'bg-white text-[#0f1419] border border-[#c8ceca] hover:bg-[#f5f6f5] hover:border-[#9aa59f]',
  ghost:
    'bg-transparent text-[#4a5552] border border-transparent hover:text-[#0f1419] hover:bg-[#f5f6f5]',
  danger:
    'bg-[#fdf2f1] text-[#b42318] border border-[#f3c6c2] hover:bg-[#b42318] hover:text-white',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[36px] sm:min-h-0 px-3 py-1.5 text-xs gap-1.5 rounded-md',
  md: 'min-h-[40px] sm:min-h-0 px-4 py-2 text-sm gap-2 rounded-md',
  lg: 'min-h-[44px] px-5 py-2.5 text-sm gap-2 rounded-md',
};

export const BioButton: React.FC<BioButtonProps> = ({
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  className = '',
  children,
  type = 'button',
  ...props
}) => {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center font-medium cursor-pointer transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {leftIcon && <span className="shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
};
