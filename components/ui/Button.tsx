import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        className={cn(
          'inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          {
            // Variant styles
            'bg-primary-red text-white shadow-md hover:bg-primary-red-dark hover:shadow-lg hover:-translate-y-0.5':
              variant === 'primary',
            'bg-white text-primary-red border-2 border-secondary-gold hover:bg-primary-cream hover:border-secondary-gold-dark':
              variant === 'secondary',
            'bg-transparent text-primary-red border-2 border-primary-red hover:bg-primary-red hover:text-white':
              variant === 'outline',

            // Size styles
            'px-4 py-2 text-sm': size === 'sm',
            'px-6 py-3 text-base': size === 'md',
            'px-8 py-4 text-lg': size === 'lg',
          },
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

export default Button;
