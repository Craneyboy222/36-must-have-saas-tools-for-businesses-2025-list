import React from 'react';

interface MetricProps {
  label: string;
  value: number;
  change: number;
}

const Metric: React.FC<MetricProps> = ({ label, value, change }) => {
  const isPositive = change >= 0;
  return (
    <div className="p-4 bg-white rounded shadow-md">
      <h3 className="text-sm font-medium text-gray-500">{label}</h3>
      <div className="mt-1 flex items-baseline">
        <span className="text-2xl font-semibold text-gray-900">{value}</span>
        <span className={`ml-2 text-sm font-medium ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
          {isPositive ? '+' : ''}{change}%
        </span>
      </div>
    </div>
  );
};

export default Metric;
