import React, { useState } from 'react';

interface RatingProps {
  maxRating: number;
  onRatingChange: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ maxRating, onRatingChange }) => {
  const [currentRating, setCurrentRating] = useState(0);

  const handleRating = (rating: number) => {
    setCurrentRating(rating);
    onRatingChange(rating);
  };

  return (
    <div className="rating-component flex">
      {[...Array(maxRating)].map((_, index) => (
        <button
          key={index}
          onClick={() => handleRating(index + 1)}
          className={`p-1 ${currentRating > index ? 'text-yellow-500' : 'text-gray-400'}`}
          aria-label={`Rate ${index + 1} star`}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default Rating;