import React from 'react';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
}

const Icon: React.FC<IconProps> = ({ name, size = 24, color = 'currentColor' }) => {
  // This would be a switch-case or a mapping of icon names to actual SVGs or components
  return <i className={`icon-${name}`} style={{ fontSize: size, color }} aria-hidden="true"></i>;
};

export default Icon;