import React from 'react';

export default function CardLayout({ children, className = '' }) {
  // Designed based on the "Layering Principle"
  return (
    <div className={`bg-surface-container-lowest rounded-2xl p-6 shadow-ambient border-none ${className}`}>
      {children}
    </div>
  );
}
