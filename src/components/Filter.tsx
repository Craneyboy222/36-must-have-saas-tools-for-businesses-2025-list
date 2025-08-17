import React, { useState } from 'react';

type FilterOption = {
  label: string;
  value: string;
};

interface FilterProps {
  options: FilterOption[];
  onFilterChange: (selected: string[]) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onFilterChange }) => {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const handleCheckboxChange = (value: string) => {
    setSelectedOptions((prev) => {
      const newSelected = prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value];
      onFilterChange(newSelected);
      return newSelected;
    });
  };

  return (
    <div className="filter-component">
      {options.map((option) => (
        <label key={option.value} className="block">
          <input
            type="checkbox"
            value={option.value}
            checked={selectedOptions.includes(option.value)}
            onChange={() => handleCheckboxChange(option.value)}
            className="mr-2"
            aria-label={`Filter by ${option.label}`}
          />
          {option.label}
        </label>
      ))}
    </div>
  );
};

export default Filter;