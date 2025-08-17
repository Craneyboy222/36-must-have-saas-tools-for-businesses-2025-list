import React from 'react';

interface SortProps {
  options: string[];
  onSortChange: (option: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSortChange }) => {
  return (
    <div className="sort-component">
      <select
        onChange={(e) => onSortChange(e.target.value)}
        className="p-2 border rounded"
        aria-label="Sort Options"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Sort;