import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

export function Card({ children, className = '', onClick, hoverable = false }: CardProps) {
  return (
    <div
      className={['card', hoverable ? 'card--hoverable' : '', className].filter(Boolean).join(' ')}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
