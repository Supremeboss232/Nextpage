import React from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variantClass: Record<Variant, string> = {
  primary: 'bg-brandPrimary text-white hover:bg-teal-600',
  secondary: 'bg-white text-brandPrimary border border-gray-200 hover:bg-gray-50',
  ghost: 'bg-transparent text-gray-700 hover:bg-gray-100'
};

const sizeClass: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg'
};

export default function Button({ variant = 'primary', size = 'md', children, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center rounded-md font-medium focus:outline-none ${variantClass[variant]} ${sizeClass[size]}`}
      {...props}
    >
      {children}
    </button>
  );
}
