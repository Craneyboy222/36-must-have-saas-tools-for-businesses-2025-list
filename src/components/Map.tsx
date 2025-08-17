import React from 'react';
import PropTypes from 'prop-types';

interface MapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  className?: string;
}

const Map: React.FC<MapProps> = ({ latitude, longitude, zoom = 10, className }) => {
  const mapSrc = `https://maps.google.com/maps?q=${latitude},${longitude}&z=${zoom}&output=embed`;

  return (
    <iframe
      title="Map"
      className={className}
      src={mapSrc}
      width="100%"
      height="450"
      style={{ border: '0' }}
      allowFullScreen
      loading="lazy"
      aria-label="Map showing location"
    ></iframe>
  );
};

Map.propTypes = {
  latitude: PropTypes.number.isRequired,
  longitude: PropTypes.number.isRequired,
  zoom: PropTypes.number,
  className: PropTypes.string,
};

export default Map;
