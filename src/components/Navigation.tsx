import React from 'react';
import { Link } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav aria-label="Main Navigation">
      <ul className="flex">
        <li className="mr-4">
          <Link to="/" className="hover:underline">Home</Link>
        </li>
        <li className="mr-4">
          <Link to="/projects" className="hover:underline">Projects</Link>
        </li>
        <li>
          <Link to="/tasks" className="hover:underline">Tasks</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
