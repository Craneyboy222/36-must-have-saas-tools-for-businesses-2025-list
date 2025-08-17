import React, { useState } from 'react';
import PropTypes from 'prop-types';
import 'tailwindcss/tailwind.css';

interface TabsProps {
  labels: string[];
  children: React.ReactNode[];
}

const Tabs: React.FC<TabsProps> = ({ labels, children }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex" aria-label="Tabs">
          {labels.map((label, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === index ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              aria-current={activeTab === index ? 'page' : undefined}
              aria-label={label}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-6">
        {children[activeTab]}
      </div>
    </div>
  );
};

Tabs.propTypes = {
  labels: PropTypes.arrayOf(PropTypes.string).isRequired,
  children: PropTypes.arrayOf(PropTypes.node).isRequired
};

export default Tabs;
