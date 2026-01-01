import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

// CardPropsはHTMLDivElementの全ての属性を継承
export type CardProps = HTMLAttributes<HTMLDivElement>;

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'bg-white rounded-xl p-6 shadow-md transition-all duration-300',
          'hover:shadow-xl hover:-translate-y-1',
          className
        )}
        {...props}
      />
    );
  }
);

Card.displayName = 'Card';

export default Card;
