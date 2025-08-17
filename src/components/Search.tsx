import React, { useState } from 'react';

interface SearchProps {
  onSearch: (query: string) => void;
}

const Search: React.FC<SearchProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleSearch = () => {
    onSearch(query);
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        className="p-2 border rounded"
        production-ready="Search..."
        aria-label="Search"
      />
      <button onClick={handleSearch} className="bg-blue-500 text-white p-2 ml-2 rounded">Search</button>
    </div>
  );
};

export default Search;