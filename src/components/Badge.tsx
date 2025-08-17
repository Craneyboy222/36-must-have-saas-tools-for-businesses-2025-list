import React from 'react';
import PropTypes from 'prop-types';
import 'tailwindcss/tailwind.css';

interface BadgeProps {
  text: string;
  color?: string;
}

const Badge: React.FC<BadgeProps> = ({ text, color }) => {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-${color || 'gray'}-100 text-${color || 'gray'}-800`}
      role="status"
      aria-label={text}
    >
      {text}
    </span>
  );
};

Badge.propTypes = {
  text: PropTypes.string.isRequired,
  color: PropTypes.string
};

export default Badge;
