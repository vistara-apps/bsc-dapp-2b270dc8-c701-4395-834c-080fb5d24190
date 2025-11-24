import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  variant?: 'default' | 'highlight';
  className?: string;
}

export function Card({ children, variant = 'default', className = '' }: CardProps) {
  return (
    <div
      className={`
        bg-surface rounded-lg p-lg shadow-card
        ${variant === 'highlight' ? 'border-2 border-primary' : 'border border-bg'}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
