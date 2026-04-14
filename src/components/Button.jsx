import React from 'react';

export default function Button({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) {
  const baseStyles = "px-6 py-3 rounded-full font-display font-bold transition-transform duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none hover:scale-[0.98]";
  
  const variants = {
    primary: "gem-gradient text-white shadow-none",
    secondary: "bg-surface-container-highest text-on-surface"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
