import React from 'react';

interface StatusIndicatorProps {
  status: string;
}

const StatusIndicator: React.FC<StatusIndicatorProps> = ({ status }) => {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${status === 'Active' ? 'bg-green-400' : 'bg-gray-400'}`} />
      <span className={`text-sm font-medium ${status === 'Active' ? 'text-green-600' : 'text-gray-500'}`}>
        {status}
      </span>
    </div>
  );
};

export default StatusIndicator;