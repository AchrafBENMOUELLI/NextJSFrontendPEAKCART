// A simple alert component to show success or error messages
// Like a notification banner

import React from 'react';

interface AlertProps {
  type: 'success' | 'error' | 'info'; // Type of alert
  message: string; // Message to show
  onClose?: () => void; // Optional close button
}

export default function Alert({ type, message, onClose }: AlertProps) {
  // Different colors for different types
  const styles = {
    success: 'bg-green-100 border-green-500 text-green-700',
    error: 'bg-red-100 border-red-500 text-red-700',
    info: 'bg-blue-100 border-blue-500 text-blue-700',
  };

  return (
    <div className={`border-l-4 p-4 mb-4 rounded ${styles[type]}`}>
      <div className="flex items-center justify-between">
        <p>{message}</p>
        {onClose && (
          <button
            onClick={onClose}
            className="text-lg font-bold ml-4 hover:opacity-70"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}
