import React from 'react';

interface SwissFlagProps {
  className?: string;
}

export const SwissFlag: React.FC<SwissFlagProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={`inline-block shrink-0 rounded-[2px] ${className}`}
  >
    <rect width="24" height="24" rx="3" fill="#D52B1E" />
    <rect x="10" y="5" width="4" height="14" fill="#FFFFFF" />
    <rect x="5" y="10" width="14" height="4" fill="#FFFFFF" />
  </svg>
);
