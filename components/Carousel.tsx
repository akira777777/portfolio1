import React, { useState, useMemo, memo, useCallback } from 'react';
import { Card } from './Card';

interface CarouselItem {
  id: string;
  image?: string;
  title: string;
  description?: string;
  tags?: string[];
}

interface CarouselProps {
  items: CarouselItem[];
  onItemClick?: (item: CarouselItem) => void;
}

const CarouselComponent: React.FC<CarouselProps> = ({ items, onItemClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  }, [items.length]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  }, [items.length]);

  // Memoize displayed items to avoid unnecessary calculations
  const displayItems = useMemo(() => {
    const visibleItems = 3;
    const result: CarouselItem[] = [];
    for (let i = 0; i < visibleItems && i < items.length; i++) {
      result.push(items[(currentIndex + i) % items.length]);
    }
    return result;
  }, [currentIndex, items]);

  const handleItemClick = useCallback(
    (item: CarouselItem) => {
      onItemClick?.(item);
    },
    [onItemClick]
  );

  return (
    <div className="w-full bg-black py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white">Featured Work</h2>
          <div className="flex gap-2">
            <button
              onClick={goToPrevious}
              title="Previous projects"
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:text-white hover:border-white/30 transition-all duration-300"
              aria-label="Go to previous carousel item"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={goToNext}
              title="Next projects"
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:text-white hover:border-white/30 transition-all duration-300"
              aria-label="Go to next carousel item"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="flex gap-6 overflow-x-hidden">
          {displayItems.map((item) => (
            <button
              key={item.id}
              className="flex-shrink-0 transition-transform duration-300 text-left border-none bg-none p-0 cursor-pointer hover:scale-105"
              onClick={() => handleItemClick(item)}
              onKeyDown={(e) => e.key === 'Enter' && handleItemClick(item)}
              type="button"
              aria-label={item.title}
            >
              <Card {...item} onClick={undefined} />
            </button>
          ))}
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-2 mt-12">
          {items.map((item, idx) => (
            <button
              key={`indicator-${item.id}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              aria-current={idx === currentIndex ? 'true' : 'false'}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === currentIndex ? 'bg-white w-8' : 'bg-gray-600 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const Carousel = memo(CarouselComponent);
