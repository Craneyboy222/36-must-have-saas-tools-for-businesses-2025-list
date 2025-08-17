import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar: React.FC = () => {
  return (
    <aside className="bg-gray-200 w-64 p-4 hidden md:block">
      <nav aria-label="Sidebar Navigation">
        <ul>
          <li className="mb-2">
            <Link to="/dashboard" className="block p-2 hover:bg-gray-300">Dashboard</Link>
          </li>
          <li className="mb-2">
            <Link to="/projects" className="block p-2 hover:bg-gray-300">Projects</Link>
          </li>
          <li className="mb-2">
            <Link to="/tasks" className="block p-2 hover:bg-gray-300">Tasks</Link>
          </li>
          <li>
            <Link to="/reports" className="block p-2 hover:bg-gray-300">Reports</Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
