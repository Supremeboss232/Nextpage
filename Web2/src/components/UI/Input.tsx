import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label?: string;
  error?: string;
}

export default function Input({ id, label, error, ...props }: InputProps) {
  return (
    <div className="flex flex-col">
      {label && <label htmlFor={id} className="mb-1 text-sm font-medium text-gray-700">{label}</label>}
      <input id={id} className="border rounded-md px-3 py-2 focus:ring-2 focus:ring-brandPrimary" {...props} />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
