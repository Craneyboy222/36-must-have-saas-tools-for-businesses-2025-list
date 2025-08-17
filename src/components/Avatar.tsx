import React from 'react';
import PropTypes from 'prop-types';
import 'tailwindcss/tailwind.css';

interface AvatarProps {
  imgSrc: string;
  altText: string;
  size?: string;
}

const Avatar: React.FC<AvatarProps> = ({ imgSrc, altText, size = 'medium' }) => {
  const sizeClass = size === 'small' ? 'h-6 w-6' : size === 'large' ? 'h-12 w-12' : 'h-8 w-8';

  return (
    <img
      className={`inline-block rounded-full ${sizeClass}`}
      src={imgSrc}
      alt={altText}
      aria-label={altText}
    />
  );
};

Avatar.propTypes = {
  imgSrc: PropTypes.string.isRequired,
  altText: PropTypes.string.isRequired,
  size: PropTypes.oneOf(['small', 'medium', 'large'])
};

export default Avatar;
