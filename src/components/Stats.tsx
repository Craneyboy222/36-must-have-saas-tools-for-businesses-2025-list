import React from 'react';

interface StatProps {
  title: string;
  value: string;
  description?: string;
}

const Stat: React.FC<StatProps> = ({ title, value, description }) => (
  <div className="p-4 bg-white rounded-lg shadow-md">
    <h3 className="text-lg font-medium text-gray-700">{title}</h3>
    <p className="text-3xl font-bold text-blue-600">{value}</p>
    {description && <p className="text-sm text-gray-500">{description}</p>}
  </div>
);

const Stats: React.FC<{ stats: StatProps[] }> = ({ stats }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    {stats.map((stat, index) => (
      <Stat key={index} {...stat} />
    ))}
  </div>
);

export default Stats;
