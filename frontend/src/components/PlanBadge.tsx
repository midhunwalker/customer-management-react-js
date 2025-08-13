import React from 'react';

interface PlanBadgeProps {
  plan: string;
}

const PlanBadge: React.FC<PlanBadgeProps> = ({ plan }) => {
  const getStyles = () => {
    switch (plan) {
      case 'Gold':
        return 'bg-gradient-to-r from-yellow-100 to-amber-100 text-amber-800 border-amber-200';
      case 'Silver':
        return 'bg-gradient-to-r from-slate-100 to-gray-100 text-slate-700 border-slate-200';
      case 'Bronze':
        return 'bg-gradient-to-r from-orange-100 to-amber-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStyles()}`}>
      {plan}
    </span>
  );
};

export default PlanBadge;