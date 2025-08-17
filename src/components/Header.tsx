import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="bg-blue-500 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Enterprise App</h1>
        <nav>
          <Link to="/" className="mr-4">Home</Link>
          <Link to="/projects" className="mr-4">Projects</Link>
          <Link to="/tasks">Tasks</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
