
// src/components/common/Modal.jsx
import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import Button from './Button';

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  showCloseButton = true,
  preventClose = false,
  footer,
  className = '',
  ...props
}) => {
  // Empêcher le scroll du body quand le modal est ouvert
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Gérer la fermeture avec Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && !preventClose) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose, preventClose]);

  // Si le modal n'est pas ouvert, ne rien rendre
  if (!isOpen) return null;

  // Tailles
  const sizeStyles = {
    xs: 'max-w-xs',
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    '3xl': 'max-w-3xl',
    '4xl': 'max-w-4xl',
    full: 'max-w-full mx-4'
  };

  // Gérer le clic sur l'overlay
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget && !preventClose) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={handleOverlayClick}
      />

      {/* Modal Container */}
      <div className="flex min-h-full items-center justify-center p-4">
        {/* Modal */}
        <div
          className={`
            relative w-full transform overflow-hidden rounded-2xl bg-white shadow-2xl
            transition-all duration-300
            ${sizeStyles[size]}
            ${className}
          `}
          {...props}
        >
          {/* Header */}
          {(title || showCloseButton) && (
            <div className="flex items-center justify-between border-b border-gray-200 p-6">
              {title && (
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {title}
                  </h3>
                </div>
              )}
              
              {showCloseButton && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  disabled={preventClose}
                  className="ml-4"
                  icon={<X className="w-5 h-5" />}
                />
              )}
            </div>
          )}

          {/* Content */}
          <div className="max-h-[calc(100vh-200px)] overflow-y-auto p-6">
            {children}
          </div>

          {/* Footer */}
          {footer && (
            <div className="border-t border-gray-200 p-6">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Modal Footer avec actions
const ModalFooter = ({ 
  onCancel, 
  onConfirm, 
  cancelText = 'Annuler', 
  confirmText = 'Confirmer',
  cancelVariant = 'outline',
  confirmVariant = 'primary',
  loading = false,
  disabled = false,
  children 
}) => {
  if (children) {
    return <div className="flex items-center justify-end space-x-4">{children}</div>;
  }

  return (
    <div className="flex items-center justify-end space-x-4">
      {onCancel && (
        <Button
          variant={cancelVariant}
          onClick={onCancel}
          disabled={loading || disabled}
        >
          {cancelText}
        </Button>
      )}
      
      {onConfirm && (
        <Button
          variant={confirmVariant}
          onClick={onConfirm}
          loading={loading}
          disabled={disabled}
        >
          {confirmText}
        </Button>
      )}
    </div>
  );
};



Modal.Footer = ModalFooter;

export default Modal;