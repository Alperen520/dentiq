import React from 'react';

interface ToothIconProps {
  size?: number;
  color?: string;
  className?: string;
}

const ToothIcon: React.FC<ToothIconProps> = ({ size = 32, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path
      d="M32 4C24.5 4 20 8 18 12C16 16 12 18 10 22C8 26 8 32 10 38C12 44 16 52 20 58C22 60 24 60 26 56C28 52 28 44 30 40C31 38 33 38 34 40C36 44 36 52 38 56C40 60 42 60 44 58C48 52 52 44 54 38C56 32 56 26 54 22C52 18 48 16 46 12C44 8 39.5 4 32 4Z"
      fill={color}
      opacity="0.15"
    />
    <path
      d="M32 4C24.5 4 20 8 18 12C16 16 12 18 10 22C8 26 8 32 10 38C12 44 16 52 20 58C22 60 24 60 26 56C28 52 28 44 30 40C31 38 33 38 34 40C36 44 36 52 38 56C40 60 42 60 44 58C48 52 52 44 54 38C56 32 56 26 54 22C52 18 48 16 46 12C44 8 39.5 4 32 4Z"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ToothIcon;
