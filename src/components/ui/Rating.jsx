// src/components/ui/Rating.jsx
import React, { useState } from 'react';
import { Star } from 'lucide-react';

const Rating = ({
  rating = 0,
  maxRating = 5,
  size = 'md',
  editable = false,
  showValue = false,
  showCount = false,
  count = 0,
  onChange,
  className = '',
  ...props
}) => {
  const [hoverRating, setHoverRating] = useState(0);
  const [localRating, setLocalRating] = useState(rating);

  // Tailles
  const sizeStyles = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
    xl: 'w-8 h-8'
  };

  // Gestion du hover et clic
  const handleMouseEnter = (index) => {
    if (editable) {
      setHoverRating(index + 1);
    }
  };

  const handleMouseLeave = () => {
    if (editable) {
      setHoverRating(0);
    }
  };

  const handleClick = (index) => {
    if (editable) {
      const newRating = index + 1;
      setLocalRating(newRating);
      onChange?.(newRating);
    }
  };

  // Rating affiché (hover ou réel)
  const displayRating = hoverRating || localRating;

  return (
    <div className={`flex items-center ${className}`} {...props}>
      <div className="flex">
        {[...Array(maxRating)].map((_, index) => {
          const starValue = index + 1;
          const isFilled = starValue <= displayRating;
          const isHalf = starValue - 0.5 === displayRating;

          return (
            <button
              key={index}
              type="button"
              className={`p-0.5 ${editable ? 'cursor-pointer' : 'cursor-default'}`}
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={handleMouseLeave}
              onClick={() => handleClick(index)}
              disabled={!editable}
              aria-label={`Noter ${starValue} étoile${starValue > 1 ? 's' : ''}`}
            >
              <div className="relative">
                {/* Étoile vide */}
                <Star
                  className={`${sizeStyles[size]} text-gray-300`}
                  fill="currentColor"
                />
                
                {/* Étoile remplie */}
                <div
                  className={`absolute top-0 left-0 overflow-hidden ${
                    isHalf ? 'w-1/2' : isFilled ? 'w-full' : 'w-0'
                  }`}
                >
                  <Star
                    className={`${sizeStyles[size]} text-yellow-400`}
                    fill="currentColor"
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Affichage du score et du nombre d'avis */}
      {(showValue || showCount) && (
        <div className="ml-2">
          {showValue && (
            <span className="text-sm font-medium text-gray-900">
              {localRating.toFixed(1)}
            </span>
          )}
          
          {showValue && showCount && (
            <span className="mx-1 text-gray-400">•</span>
          )}
          
          {showCount && count > 0 && (
            <span className="text-sm text-gray-600">
              ({count} avis)
            </span>
          )}
        </div>
      )}
    </div>
  );
};

// Rating avec précision
export const DetailedRating = ({ ratings = [], className = '' }) => {
  const totalRatings = ratings.reduce((sum, rating) => sum + rating.count, 0);
  const averageRating = ratings.reduce((sum, rating) => sum + (rating.stars * rating.count), 0) / totalRatings || 0;

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Note moyenne */}
      <div className="flex items-center">
        <div className="text-3xl font-bold text-gray-900 mr-3">
          {averageRating.toFixed(1)}
        </div>
        <div>
          <Rating rating={averageRating} showValue={false} />
          <div className="text-sm text-gray-600 mt-1">
            {totalRatings} avis
          </div>
        </div>
      </div>

      {/* Détails par étoile */}
      <div className="space-y-2">
        {[5, 4, 3, 2, 1].map((stars) => {
          const rating = ratings.find(r => r.stars === stars);
          const count = rating?.count || 0;
          const percentage = totalRatings > 0 ? (count / totalRatings) * 100 : 0;

          return (
            <div key={stars} className="flex items-center">
              <div className="w-10 text-sm text-gray-600">
                {stars} étoiles
              </div>
              
              <div className="flex-1 mx-3">
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-400 rounded-full"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
              
              <div className="w-10 text-right text-sm text-gray-600">
                {count}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Rating;