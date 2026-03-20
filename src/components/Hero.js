import React from 'react';
import { Link } from 'react-router-dom';

const Hero = ({ 
  title, 
  subtitle, 
  backgroundImage, 
  buttons = [],
  className = ''
}) => {
  const heroStyle = backgroundImage ? {
    backgroundImage: `linear-gradient(rgba(10, 31, 68, 0.7), rgba(10, 31, 68, 0.8)), url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed'
  } : {
    background: 'linear-gradient(135deg, #0a1f44 0%, #1a3a6e 100%)'
  };

  return (
    <div 
      className={`relative min-h-screen flex items-center justify-center text-white ${className}`}
      style={heroStyle}
    >
      <div className="absolute inset-0 bg-black/20"></div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 fade-in text-shadow">
          {title}
        </h1>
        
        {subtitle && (
          <p className="text-xl md:text-2xl lg:text-3xl mb-8 text-ijem-gold font-semibold fade-in" style={{ animationDelay: '0.3s' }}>
            {subtitle}
          </p>
        )}
        
        {buttons.length > 0 && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in" style={{ animationDelay: '0.6s' }}>
            {buttons.map((button, index) => (
              <Link
                key={index}
                to={button.to}
                className={`
                  ${button.primary ? 'btn-primary' : 'btn-secondary'}
                  ${button.className || ''}
                `}
              >
                {button.text}
              </Link>
            ))}
          </div>
        )}
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
};

export default Hero;
