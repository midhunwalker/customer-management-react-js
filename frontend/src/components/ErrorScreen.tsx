// src/components/ErrorScreen.tsx
import React from 'react';

interface ErrorScreenProps {
  error: string;
}

const ErrorScreen: React.FC<ErrorScreenProps> = ({ error }) => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center">
    <div className="text-center text-red-500">
      <p>{error}</p>
    </div>
  </div>
);

export default ErrorScreen;