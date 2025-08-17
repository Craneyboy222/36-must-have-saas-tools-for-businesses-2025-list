import React from 'react';
import PropTypes from 'prop-types';
import { ChevronRightIcon } from '@heroicons/react/solid';
import 'tailwindcss/tailwind.css';

interface BreadcrumbProps {
  items: { label: string, href: string }[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav className="flex" aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-3">
        {items.map((item, index) => (
          <li className="inline-flex items-center" key={index}>
            {index > 0 && <ChevronRightIcon className="h-5 w-5 text-gray-400" />}
            <a
              href={item.href}
              className="ml-1 text-sm font-medium text-gray-700 hover:text-gray-900 md:ml-2"
              aria-current={index === items.length - 1 ? 'page' : undefined}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
};

Breadcrumb.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired
    })
  ).isRequired
};

export default Breadcrumb;
