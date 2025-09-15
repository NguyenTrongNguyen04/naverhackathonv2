import React, { useState, useEffect, useRef } from 'react';

const FadeIn = ({ 
  children, 
  delay = 0, 
  duration = 500, 
  direction = 'up',
  className = '' 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  const getTransformClass = () => {
    switch (direction) {
      case 'up':
        return isVisible ? 'translate-y-0' : 'translate-y-4';
      case 'down':
        return isVisible ? 'translate-y-0' : '-translate-y-4';
      case 'left':
        return isVisible ? 'translate-x-0' : 'translate-x-4';
      case 'right':
        return isVisible ? 'translate-x-0' : '-translate-x-4';
      case 'scale':
        return isVisible ? 'scale-100' : 'scale-95';
      default:
        return isVisible ? 'translate-y-0' : 'translate-y-4';
    }
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-${duration} ease-out ${
        isVisible ? 'opacity-100' : 'opacity-0'
      } ${getTransformClass()} ${className}`}
    >
      {children}
    </div>
  );
};

export default FadeIn;
