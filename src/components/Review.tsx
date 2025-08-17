import React from 'react';
import { AiFillStar } from 'react-icons/ai';

type ReviewProps = {
  rating: number;
  maxRating?: number;
};

const Review: React.FC<ReviewProps> = ({ rating, maxRating = 5 }) => {
  return (
    <div className="flex">
      {[...Array(maxRating)].map((_, index) => (
        <AiFillStar
          key={index}
          className={index < rating ? 'text-yellow-500' : 'text-gray-300'}
          aria-hidden="true"
        />
      ))}
    </div>
  );
};

export default Review;