// src/components/product/QuickView.jsx
import React, { useState } from 'react';
import { X, ShoppingBag, Heart, Share2, Star, Truck, Check } from 'lucide-react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import { useCart } from '../../contexts/CartContext';

const QuickView = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity
    });
    setAddedToCart(true);
    
    // Reset après 2 secondes
    setTimeout(() => {
      setAddedToCart(false);
    }, 2000);
  };

  const features = [
    { icon: <Truck className="w-4 h-4" />, text: 'Livraison gratuite dès 50€' },
    { icon: <Check className="w-4 h-4" />, text: 'Retour gratuit sous 30 jours' }
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="2xl"
      preventClose={addedToCart}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Images */}
        <div>
          <div className="mb-4">
            <img
              src={product.images?.[selectedImage] || product.image}
              alt={product.name}
              className="w-full h-80 object-cover rounded-xl"
            />
          </div>
          
          {product.images && product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`border-2 rounded-lg overflow-hidden ${
                    selectedImage === index 
                      ? 'border-primary' 
                      : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          {/* Header */}
          <div className="mb-4">
            {product.discount > 0 && (
              <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold mr-3">
                -{product.discount}%
              </span>
            )}
            {product.isNew && (
              <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                NOUVEAU
              </span>
            )}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {product.name}
          </h2>

          {/* Rating */}
          <div className="flex items-center mb-4">
            <div className="flex items-center mr-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-gray-600">({product.reviewCount} avis)</span>
          </div>

          {/* Description */}
          <p className="text-gray-600 mb-6 line-clamp-3">
            {product.description}
          </p>

          {/* Price */}
          <div className="mb-6">
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-3xl font-bold text-primary">
                {product.price.toFixed(2)}€
              </span>
              {product.discount > 0 && (
                <span className="text-xl text-gray-500 line-through">
                  {(product.price / (1 - product.discount / 100)).toFixed(2)}€
                </span>
              )}
            </div>
            <p className="text-sm text-gray-500">TVA incluse</p>
          </div>

          {/* Quantity */}
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100"
              >
                −
              </button>
              <span className="px-4 py-2 border-x border-gray-300 font-medium">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100"
              >
                +
              </button>
            </div>

            <div className="text-sm text-gray-600">
              {product.stock > 10 ? (
                <span className="text-green-600">En stock</span>
              ) : product.stock > 0 ? (
                <span className="text-yellow-600">Stock limité</span>
              ) : (
                <span className="text-red-600">Rupture de stock</span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-4 mb-6">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              icon={<ShoppingBag className="w-5 h-5" />}
              onClick={handleAddToCart}
              disabled={product.stock === 0 || addedToCart}
              loading={addedToCart}
            >
              {addedToCart ? 'Ajouté au panier' : 'Ajouter au panier'}
            </Button>

            <div className="grid grid-cols-2 gap-4">
              <Button
                variant="outline"
                onClick={() => setIsWishlisted(!isWishlisted)}
                icon={<Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />}
              >
                {isWishlisted ? 'Retirer' : 'Wishlist'}
              </Button>
              
              <Button
                variant="outline"
                icon={<Share2 className="w-5 h-5" />}
              >
                Partager
              </Button>
            </div>
          </div>

          {/* Features */}
          <div className="border-t border-gray-200 pt-6">
            <div className="space-y-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center text-sm text-gray-600">
                  {feature.icon}
                  <span className="ml-2">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Success Toast */}
      {addedToCart && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-slide-up z-50">
          <div className="flex items-center space-x-3">
            <Check className="w-5 h-5" />
            <span>Produit ajouté au panier !</span>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default QuickView;