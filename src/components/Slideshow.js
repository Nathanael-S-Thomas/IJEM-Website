import React, { useState, useEffect } from 'react';

const Slideshow = ({ 
  images = [], 
  interval = 4000, 
  showControls = true, 
  showIndicators = true,
  autoPlay = true,
  fullScreen = false,
  className = ''
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);

  // Default placeholder images if none provided
  const defaultImages = [
    {
      url: '',
      title: 'Youth Camp Worship',
      description: 'Powerful worship sessions at our youth camps',
      category: 'camp'
    },
    {
      url: '',
      title: 'VBS Children',
      description: 'Children learning and growing in faith',
      category: 'vbs'
    },
    {
      url: '',
      title: 'Leadership Training',
      description: 'Training the next generation of leaders',
      category: 'leadership'
    },
    {
      url: '',
      title: 'Church Planting',
      description: 'Establishing new communities of faith',
      category: 'ministry'
    },
    {
      url: '',
      title: 'Outreach Program',
      description: 'Reaching communities with love and support',
      category: 'outreach'
    }
  ];

  const slideshowImages = images.length > 0 ? images : defaultImages;

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === slideshowImages.length - 1 ? 0 : prevIndex + 1
      );
    }, interval);

    return () => clearInterval(timer);
  }, [isPlaying, interval, slideshowImages.length]);

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? slideshowImages.length - 1 : currentIndex - 1);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === slideshowImages.length - 1 ? 0 : currentIndex + 1);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className={`relative w-full ${fullScreen ? 'h-screen' : 'h-96 md:h-[500px]'} bg-ijem-blue rounded-lg overflow-hidden ${className}`}>
      {/* Main Slide */}
      <div className="relative w-full h-full">
        {slideshowImages[currentIndex].url ? (
          <img
            src={slideshowImages[currentIndex].url}
            alt={slideshowImages[currentIndex].title}
            className="w-full h-full object-cover"
          />
        ) : (
          // Placeholder gradient background
          <div className="w-full h-full bg-gradient-to-br from-ijem-blue to-ijem-gold flex items-center justify-center">
            <div className="text-center text-white p-8">
              <div className="text-6xl mb-4">📷</div>
              <h3 className="text-2xl font-bold mb-2">{slideshowImages[currentIndex].title}</h3>
              <p className="text-lg opacity-90">{slideshowImages[currentIndex].description}</p>
              <div className="mt-4 text-sm opacity-75">
                Category: {slideshowImages[currentIndex].category}
              </div>
            </div>
          </div>
        )}
        
        {/* Overlay for text */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        
        {/* Slide Information */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-2">
            {slideshowImages[currentIndex].title}
          </h3>
          <p className="text-lg opacity-90">
            {slideshowImages[currentIndex].description}
          </p>
        </div>
      </div>

      {/* Navigation Controls */}
      {showControls && (
        <>
          {/* Previous Button */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors duration-300"
            aria-label="Previous slide"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Next Button */}
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors duration-300"
            aria-label="Next slide"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Play/Pause Button */}
          <button
            onClick={togglePlayPause}
            className="absolute right-4 bottom-4 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors duration-300"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
          </button>
        </>
      )}

      {/* Slide Indicators */}
      {showIndicators && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slideshowImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-white w-8' 
                  : 'bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Slideshow;
