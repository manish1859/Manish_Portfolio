import React from 'react';

const BrandLogo = ({ size = 38, className = '' }) => {
  const iconSize = Math.round(size * 0.54);

  return (
    <div
      className={`d-flex align-items-center justify-content-center rounded-circle flex-shrink-0 ${className}`.trim()}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: 'linear-gradient(135deg, #7C3AED, #6366F1)',
      }}
    >
      <svg
        viewBox="0 0 24 24"
        width={iconSize}
        height={iconSize}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M3.9 18.4L5.35 5.6H8.4L12 12L15.6 5.6H18.65L20.1 18.4H16.85L15.8 10.8L12.5 16.8H11.5L8.2 10.8L7.15 18.4H3.9Z"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="0.6"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export default BrandLogo;
