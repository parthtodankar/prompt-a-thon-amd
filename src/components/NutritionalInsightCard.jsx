import React from 'react';
import CardLayout from './CardLayout';

export default function NutritionalInsightCard({ insight, data, className = '' }) {
  // A specialized component: A surface-container-lowest card with a 4px left-accent bar using the primary color.
  return (
    <div className={`relative overflow-hidden pl-4 ${className}`}>
      {/* 4px Left Accent Bar */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-l-2xl"></div>
      
      <CardLayout className="rounded-l-none ml-1">
        <h3 className="text-xl font-display font-bold text-on-surface mb-2">{insight}</h3>
        <p className="text-sm font-body text-on-surface-variant leading-relaxed">
          {data}
        </p>
      </CardLayout>
    </div>
  );
}
