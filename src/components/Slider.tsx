'use client';

import { useState, useRef, useEffect } from 'react';

interface SliderProps {
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
  isDarkMode?: boolean;
}

export default function Slider({ min, max, value, onChange, isDarkMode = false }: SliderProps) {
  const [percentage, setPercentage] = useState<number>(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef<boolean>(false);

  useEffect(() => {
    // Calculate percentage based on value
    const calculatedPercentage = ((value - min) / (max - min)) * 100;
    setPercentage(calculatedPercentage);
  }, [value, min, max]);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!sliderRef.current) return;
    
    const rect = sliderRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    const clampedPercentage = Math.max(0, Math.min(100, percentage));
    
    // Calculate the new value based on percentage
    const newValue = Math.round(min + (clampedPercentage / 100) * (max - min));
    onChange(newValue);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    isDragging.current = true;
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleTouchStart = () => {
    isDragging.current = true;
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current || !sliderRef.current) return;
    
    const rect = sliderRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    const clampedPercentage = Math.max(0, Math.min(100, percentage));
    
    // Calculate the new value based on percentage
    const newValue = Math.round(min + (clampedPercentage / 100) * (max - min));
    onChange(newValue);
  };

  const handleTouchMove = (e: TouchEvent) => {
    e.preventDefault();
    if (!isDragging.current || !sliderRef.current) return;
    
    const rect = sliderRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    const clampedPercentage = Math.max(0, Math.min(100, percentage));
    
    // Calculate the new value based on percentage
    const newValue = Math.round(min + (clampedPercentage / 100) * (max - min));
    onChange(newValue);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
    document.removeEventListener('touchmove', handleTouchMove);
    document.removeEventListener('touchend', handleTouchEnd);
  };

  return (
    <div className="px-1">
      <div 
        ref={sliderRef}
        className="relative h-2 rounded-full cursor-pointer"
        style={{ backgroundColor: isDarkMode ? '#4a5568' : '#edf2f7' }}
        onClick={handleClick}
      >
        <div 
          className="absolute h-full rounded-full"
          style={{ 
            width: `${percentage}%`,
            backgroundColor: '#10d5c2'
          }}
        />
        <div 
          className="absolute w-10 h-10 flex items-center justify-center rounded-full bg-[#10d5c2] shadow-lg -mt-4 transform -translate-x-1/2 hover:bg-[#7aeadf] hover:shadow-xl transition-all"
          style={{ 
            left: `${percentage}%`,
            cursor: 'grab'
          }}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
        >
          <svg width="12" height="8" xmlns="http://www.w3.org/2000/svg">
            <path 
              d="M1 1l5 5 5-5" 
              stroke="#FFF" 
              strokeWidth="2" 
              fill="none" 
              fillRule="evenodd"
            />
          </svg>
        </div>
      </div>
    </div>
  );}
