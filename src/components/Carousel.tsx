import React, { useState } from 'react';

interface CarouselProps {
  images: string[];
}

const Carousel: React.FC<CarouselProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <div className="carousel-component">
      <button onClick={prevImage} aria-label="Previous Image">&#8592;</button>
      <img src={images[currentIndex]} alt={`Slide ${currentIndex + 1}`} className="w-full" />
      <button onClick={nextImage} aria-label="Next Image">&#8594;</button>
    </div>
  );
};

export default Carousel;