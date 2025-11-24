import { ReactNode } from 'react';
import { 
  InformationCircleIcon, 
  CheckCircleIcon, 
  ExclamationTriangleIcon, 
  XCircleIcon 
} from '@heroicons/react/24/solid';

interface AlertProps {
  children: ReactNode;
  variant?: 'info' | 'success' | 'warning' | 'error';
  className?: string;
}

export function Alert({ children, variant = 'info', className = '' }: AlertProps) {
  const variants = {
    info: {
      bg: 'bg-primary/10',
      border: 'border-primary/30',
      text: 'text-primary',
      icon: InformationCircleIcon,
    },
    success: {
      bg: 'bg-success/10',
      border: 'border-success/30',
      text: 'text-success',
      icon: CheckCircleIcon,
    },
    warning: {
      bg: 'bg-warning/10',
      border: 'border-warning/30',
      text: 'text-warning',
      icon: ExclamationTriangleIcon,
    },
    error: {
      bg: 'bg-danger/10',
      border: 'border-danger/30',
      text: 'text-danger',
      icon: XCircleIcon,
    },
  };

  const config = variants[variant];
  const Icon = config.icon;

  return (
    <div
      className={`
        ${config.bg} ${config.border} border rounded-lg p-md
        ${className}
      `}
    >
      <div className="flex gap-md">
        <Icon className={`h-5 w-5 ${config.text} flex-shrink-0 mt-0.5`} />
        <div className="flex-1 text-sm text-text-primary">
          {children}
        </div>
      </div>
    </div>
  );
}
