import React from 'react';
import PropTypes from 'prop-types';
import { useState } from 'react';

interface ImageProps {
  src: string;
  alt: string;
  className?: string;
}

const Image: React.FC<ImageProps> = ({ src, alt, className }) => {
  const [isError, setIsError] = useState(false);

  const handleError = () => {
    setIsError(true);
  };

  if (isError) {
    return <div role="alert" className="text-red-500">Image failed to load.</div>;
  }

  return <img src={src} alt={alt} className={className} onError={handleError} />;
};

Image.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  className: PropTypes.string,
};

export default Image;
