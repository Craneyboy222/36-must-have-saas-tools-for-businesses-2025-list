import React from 'react';
import PropTypes from 'prop-types';
import 'tailwindcss/tailwind.css';

interface MenuProps {
  items: { label: string, href: string }[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <nav className="bg-white shadow-md">
      <ul className="flex space-x-4">
        {items.map((item, index) => (
          <li key={index}>
            <a
              href={item.href}
              className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
              aria-label={item.label}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

Menu.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired
    })
  ).isRequired
};

export default Menu;
