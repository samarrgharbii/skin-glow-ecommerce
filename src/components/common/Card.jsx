// src/components/common/Card.jsx
import React from 'react';

const Card = ({
  children,
  variant = 'default',
  padding = 'md',
  shadow = 'md',
  hover = false,
  className = '',
  onClick,
  ...props
}) => {
  // Variants
  const variantStyles = {
    default: 'bg-white border border-gray-200',
    elevated: 'bg-white shadow-lg',
    outlined: 'bg-transparent border-2 border-gray-200',
    filled: 'bg-gray-50',
    primary: 'bg-primary/10 border border-primary/20',
    dark: 'bg-gray-900 text-white'
  };

  // Padding
  const paddingStyles = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10'
  };

  // Shadow
  const shadowStyles = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow',
    lg: 'shadow-lg',
    xl: 'shadow-xl'
  };

  // Hover effect
  const hoverStyles = hover
    ? 'transition-all duration-300 hover:-translate-y-1 hover:shadow-xl'
    : '';

  // Combined styles
  const cardStyles = `
    rounded-xl
    ${variantStyles[variant]}
    ${paddingStyles[padding]}
    ${shadowStyles[shadow]}
    ${hoverStyles}
    ${className}
  `;

  return (
    <div
      className={cardStyles}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
};

// Card Header
const CardHeader = ({ children, className = '', ...props }) => (
  <div className={`mb-4 ${className}`} {...props}>
    {children}
  </div>
);

// Card Title
const CardTitle = ({ children, size = 'lg', className = '', ...props }) => {
  const sizeStyles = {
    sm: 'text-lg font-semibold',
    md: 'text-xl font-semibold',
    lg: 'text-2xl font-bold'
  };

  return (
    <h3 className={`${sizeStyles[size]} text-gray-900 ${className}`} {...props}>
      {children}
    </h3>
  );
};

// Card Description
const CardDescription = ({ children, className = '', ...props }) => (
  <p className={`text-gray-600 mt-1 ${className}`} {...props}>
    {children}
  </p>
);

// Card Content
const CardContent = ({ children, className = '', ...props }) => (
  <div className={className} {...props}>
    {children}
  </div>
);

// Card Footer
const CardFooter = ({ children, className = '', ...props }) => (
  <div className={`mt-6 pt-6 border-t border-gray-200 ${className}`} {...props}>
    {children}
  </div>
);

// Attach subcomponents
Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Description = CardDescription;
Card.Content = CardContent;
Card.Footer = CardFooter;

export default Card;