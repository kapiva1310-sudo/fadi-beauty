import React from 'react';
import { FadiLogoMark } from './FadiLogoMark';

interface FadiLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const FadiLogo: React.FC<FadiLogoProps> = ({
  variant = 'dark',
  showTagline = false,
  size = 'md',
  className = '',
}) => {
  const primaryText = variant === 'light' ? '#FFFCFF' : '#1E1428';
  const secondaryText = variant === 'light' ? '#DCCBFF' : '#6A4D86';
  const scaleClass =
    size === 'sm' ? 'h-10 w-10' : size === 'lg' ? 'h-16 w-16 sm:h-20 sm:w-20' : 'h-12 w-12 sm:h-14 sm:w-14';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <FadiLogoMark variant={variant === 'light' ? 'light' : 'dark'} className={`${scaleClass} shrink-0`} />
      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5">
          <span
            className="font-display text-2xl sm:text-3xl font-medium tracking-[0.26em]"
            style={{ color: primaryText }}
          >
            FADI
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF6A]" aria-hidden="true" />
        </div>
        {showTagline && (
          <span
            className="mt-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em]"
            style={{ color: secondaryText }}
          >
            Jardim de Beleza Inclusiva
          </span>
        )}
      </div>
    </div>
  );
};
