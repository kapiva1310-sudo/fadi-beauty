import React from 'react';

interface OrnamentalDividerProps {
  className?: string;
}

export const OrnamentalDivider: React.FC<OrnamentalDividerProps> = ({ className = '' }) => {
  return (
    <div className={`flex items-center justify-center gap-3 py-2 ${className}`} aria-hidden="true">
      <div className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent via-[#D4AF6A]/65 to-[#D4AF6A]" />
      <svg viewBox="0 0 60 24" className="h-5 w-12 text-[#D4AF6A]" fill="none">
        <path
          d="M6 12C12 7 18 7 24 12C18 17 12 17 6 12Z"
          stroke="currentColor"
          strokeWidth="1.1"
          fill="#DCCBFF"
          fillOpacity="0.35"
        />
        <path
          d="M54 12C48 7 42 7 36 12C42 17 48 17 54 12Z"
          stroke="currentColor"
          strokeWidth="1.1"
          fill="#F7DDEB"
          fillOpacity="0.45"
        />
        <path
          d="M30 3L32.3 9.7L39 12L32.3 14.3L30 21L27.7 14.3L21 12L27.7 9.7Z"
          fill="currentColor"
        />
      </svg>
      <div className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent via-[#D4AF6A]/65 to-[#D4AF6A]" />
    </div>
  );
};
