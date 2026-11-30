import React from 'react';
import { cn } from './Card';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'destructive';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    const variants = {
      default:
        'bg-[#00e572] text-[#09090b] border-2 border-[var(--border-color)] shadow-[var(--brutal-shadow-sm)] hover:bg-[#faff00] hover:-translate-x-[1px] hover:-translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none font-bold',
      outline:
        'border-2 border-[var(--border-color)] bg-[var(--surface-color)] text-[var(--text-color)] shadow-[var(--brutal-shadow-sm)] hover:bg-[#faff00] hover:text-[#09090b] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none font-bold',
      ghost:
        'border-2 border-transparent hover:border-[var(--border-color)] hover:bg-[var(--surface-color)] text-[var(--text-color)] font-semibold',
      destructive:
        'bg-[#ff3366] text-white border-2 border-[var(--border-color)] shadow-[var(--brutal-shadow-sm)] hover:opacity-90 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none font-bold',
    };

    const sizes = {
      default: 'h-10 px-4 py-2',
      sm: 'h-9 px-3',
      lg: 'h-11 px-8',
      icon: 'h-10 w-10',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-[2px] text-sm tracking-tight transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
