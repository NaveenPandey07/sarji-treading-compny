import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn('flex h-11 w-full rounded-2xl border border-brand-100 bg-white/80 px-4 text-sm shadow-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-zinc-800 dark:bg-zinc-950', className)}
      ref={ref}
      {...props}
    />
  );
});

Input.displayName = 'Input';

export { Input };
