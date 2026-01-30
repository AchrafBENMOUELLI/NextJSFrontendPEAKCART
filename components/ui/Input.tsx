// A simple, reusable input field component
// Shows label, input box, and error messages

import React from 'react';

interface InputProps {
  label: string; // Label text (e.g., "Email")
  type?: string; // Input type (text, email, password, etc.)
  placeholder?: string; // Placeholder text
  error?: string; // Error message to show
  value: string; // Current value
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; // When value changes
  name: string; // Input name
  required?: boolean; // Is this field required?
}

export default function Input({
  label,
  type = 'text',
  placeholder,
  error,
  value,
  onChange,
  name,
  required = false,
}: InputProps) {
  return (
    <div className="mb-4">
      {/* Label */}
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      {/* Input field */}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`
          w-full px-3 py-2
          border rounded-lg
          focus:outline-none focus:ring-2
          ${error
            ? 'border-red-500 focus:ring-red-500'
            : 'border-gray-300 focus:ring-blue-500'
          }
        `}
      />

      {/* Error message */}
      {error && (
        <p className="text-red-500 text-sm mt-1">{error}</p>
      )}
    </div>
  );
}
