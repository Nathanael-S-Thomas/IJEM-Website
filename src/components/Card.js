import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  hover = true, 
  padding = 'p-6',
  bg = 'bg-white',
  shadow = 'shadow-lg'
}) => {
  const baseClasses = `
    ${bg} 
    ${shadow} 
    ${padding} 
    rounded-lg 
    ${hover ? 'card-hover' : ''} 
    ${className}
  `;

  return (
    <div className={baseClasses}>
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '' }) => (
  <div className={`mb-4 ${className}`}>
    {children}
  </div>
);

export const CardBody = ({ children, className = '' }) => (
  <div className={className}>
    {children}
  </div>
);

export const CardFooter = ({ children, className = '' }) => (
  <div className={`mt-4 pt-4 border-t border-gray-200 ${className}`}>
    {children}
  </div>
);

export default Card;
