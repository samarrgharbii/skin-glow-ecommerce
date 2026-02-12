// src/components/common/Loader.jsx
import React from 'react';

const Loader = ({ 
  type = 'spinner',
  size = 'md',
  color = 'primary',
  fullScreen = false,
  text = 'Chargement...',
  className = ''
}) => {
  // Tailles
  const sizeStyles = {
    xs: 'w-4 h-4',
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  // Couleurs
  const colorStyles = {
    primary: 'text-primary',
    white: 'text-white',
    gray: 'text-gray-400',
    red: 'text-red-500',
    blue: 'text-blue-500',
    green: 'text-green-500',
    yellow: 'text-yellow-500'
  };

  // Spinner
  const Spinner = () => (
    <svg 
      className={`animate-spin ${sizeStyles[size]} ${colorStyles[color]} ${className}`}
      fill="none" 
      viewBox="0 0 24 24"
    >
      <circle 
        className="opacity-25" 
        cx="12" 
        cy="12" 
        r="10" 
        stroke="currentColor" 
        strokeWidth="4" 
      />
      <path 
        className="opacity-75" 
        fill="currentColor" 
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" 
      />
    </svg>
  );

  // Dots
  const Dots = () => (
    <div className={`flex space-x-2 ${className}`}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className={`
            ${sizeStyles[size]}
            bg-current rounded-full animate-bounce
            ${colorStyles[color]}
          `}
          style={{ animationDelay: `${i * 0.1}s` }}
        />
      ))}
    </div>
  );

  // Bar
  const Bar = () => (
    <div className={`w-full bg-gray-200 rounded-full overflow-hidden ${className}`}>
      <div 
        className={`
          h-2 bg-current animate-pulse
          ${colorStyles[color]}
        `}
        style={{ 
          width: '100%',
          animation: 'pulse 2s ease-in-out infinite'
        }}
      />
    </div>
  );

  // Pulse
  const Pulse = () => (
    <div className={`
      rounded-full animate-pulse
      ${sizeStyles[size]}
      ${colorStyles[color]}
      ${className}
    `} />
  );

  // Skeleton
  const Skeleton = ({ lines = 3 }) => (
    <div className="space-y-3">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={`
            h-4 bg-gray-200 rounded animate-pulse
            ${i === 0 ? 'w-3/4' : i === lines - 1 ? 'w-1/2' : 'w-full'}
            ${className}
          `}
        />
      ))}
    </div>
  );

  // Loader selon le type
  const renderLoader = () => {
    switch (type) {
      case 'dots':
        return <Dots />;
      case 'bar':
        return <Bar />;
      case 'pulse':
        return <Pulse />;
      case 'skeleton':
        return <Skeleton />;
      case 'spinner':
      default:
        return <Spinner />;
    }
  };

  // Full screen loader
  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/90 backdrop-blur-sm">
        {renderLoader()}
        {text && (
          <p className="mt-4 text-gray-600 animate-pulse">
            {text}
          </p>
        )}
      </div>
    );
  }

  // Container avec texte
  if (text) {
    return (
      <div className="flex flex-col items-center justify-center">
        {renderLoader()}
        <p className="mt-2 text-sm text-gray-500">
          {text}
        </p>
      </div>
    );
  }

  // Loader simple
  return renderLoader();
};

// Inline loader
export const InlineLoader = ({ show = true, text = 'Chargement...' }) => {
  if (!show) return null;

  return (
    <div className="inline-flex items-center space-x-2">
      <Loader type="dots" size="sm" />
      <span className="text-sm text-gray-500">{text}</span>
    </div>
  );
};

// Page loader
export const PageLoader = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
    <div className="text-center">
      <Loader type="spinner" size="xl" />
      <h2 className="mt-6 text-xl font-semibold text-gray-900">
        SkinGlow
      </h2>
      <p className="mt-2 text-gray-600">
        Chargement de l'expérience beauté...
      </p>
    </div>
  </div>
);

export default Loader;