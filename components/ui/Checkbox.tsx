import React from 'react';
import { ClassValue } from '../../types'; // For cn function

// Simplified cn utility
function cn(...inputs: ClassValue[]): string {
  return inputs.flat(Infinity).filter(Boolean).join(' ');
}

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  onCheckedChange?: (checked: boolean) => void;
  // We still allow original onChange for more complex scenarios if needed, but onCheckedChange is idiomatic
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void; 
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, onCheckedChange, onChange: originalOnChange, checked, ...props }, ref) => {
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (onCheckedChange) {
        onCheckedChange(event.target.checked);
      }
      if (originalOnChange) {
        originalOnChange(event);
      }
    };
    
    return (
      <input
        type="checkbox"
        ref={ref}
        checked={checked}
        onChange={handleChange}
        className={cn(
          'h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
          // For shadcn/ui like data-state attribute handling, you might need a utility or Radix Primitives.
          // For a simple visual change with Tailwind based on 'checked' state:
          checked ? 'bg-primary text-primary-foreground' : 'border-input',
          className
        )}
        {...props}
      />
    );
  }
);
Checkbox.displayName = 'Checkbox';

export { Checkbox };
