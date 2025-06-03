import React from 'react';
import { ClassValue } from '../../types'; // For cn function

// Simplified cn utility
function cn(...inputs: ClassValue[]): string {
  return inputs.flat(Infinity).filter(Boolean).join(' ');
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', asChild = false, children, ...props }, ref) => {
    const baseClasses =
      'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background';

    const variantClasses = {
      default: 'bg-primary text-primary-foreground hover:bg-primary/90',
      destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
      outline: 'border border-input hover:bg-accent hover:text-accent-foreground',
      secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/90',
      ghost: 'hover:bg-accent hover:text-accent-foreground',
      link: 'underline-offset-4 hover:underline text-primary',
    };

    const sizeClasses = {
      default: 'h-10 py-2 px-4',
      sm: 'h-9 px-3 rounded-md',
      lg: 'h-11 px-8 rounded-md',
      icon: 'h-10 w-10',
    };

    const combinedClasses = cn(baseClasses, variantClasses[variant], sizeClasses[size], className);

    if (asChild && React.isValidElement(children)) {
      // Ensure children is a single React element to clone
      const child = React.Children.only(children) as React.ReactElement<any, string | React.JSXElementConstructor<any>>;
      
      // Filter out props that are specific to the button element itself if they aren't valid for the child.
      // For example, `type="button"` might not be valid for a Link.
      // However, spreading all ...props is common for simplicity. User must ensure child can accept them.
      const childProps: Record<string, any> = {
        ...props,
        className: cn(combinedClasses, child.props.className),
        ref,
      };
      // Remove HTMLButtonElement specific props if the child is not a button, e.g. 'type' for a 'Link'
      if (typeof child.type !== 'string' || child.type.toLowerCase() !== 'button') {
        delete childProps.type; // Example: 'type' might not be valid on a Link component
      }


      return React.cloneElement(child, childProps);
    }

    return (
      <button
        className={combinedClasses}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';

export { Button };
