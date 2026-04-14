import React from 'react';

export default function InputFrame({ 
  label, 
  id, 
  type = 'text', 
  placeholder,
  className = '',
  ...props
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-[0.8rem] font-body text-on-surface-variant px-1 font-medium">
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        className="w-full px-4 py-3 bg-surface-container-low text-on-surface font-body rounded-xl border-none outline-none transition-all duration-300 focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 placeholder:text-outline-variant"
        {...props}
      />
    </div>
  );
}
