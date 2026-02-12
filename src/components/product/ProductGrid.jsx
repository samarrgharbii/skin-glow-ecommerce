
// src/components/product/ProductGrid.jsx
import React, { useState } from 'react';
import { Grid, List } from 'lucide-react';
import ProductCard from './ProductCard';
import Loader from '../common/Loader';

const ProductGrid = ({ 
  products, 
  loading = false, 
  error = null,
  viewMode: initialViewMode = 'grid',
  emptyMessage = 'Aucun produit trouvé',
  onViewModeChange,
  className = ''
}) => {
  const [viewMode, setViewMode] = useState(initialViewMode);

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
    onViewModeChange?.(mode);
  };

  // Loading state
  if (loading) {
    return (
      <div className={`flex justify-center py-12 ${className}`}>
        <Loader type="dots" size="lg" text="Chargement des produits..." />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className={`text-center py-12 ${className}`}>
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">⚠️</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Une erreur est survenue
        </h3>
        <p className="text-gray-600 mb-4">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark"
        >
          Réessayer
        </button>
      </div>
    );
  }

  // Empty state
  if (!products || products.length === 0) {
    return (
      <div className={`text-center py-12 ${className}`}>
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">📦</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {emptyMessage}
        </h3>
        <p className="text-gray-600">
          Essayez de modifier vos critères de recherche
        </p>
      </div>
    );
  }

  // View mode toggle
  const ViewModeToggle = () => (
    <div className="flex items-center space-x-2 p-2 bg-gray-100 rounded-lg">
      <button
        onClick={() => handleViewModeChange('grid')}
        className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow' : 'hover:bg-white/50'}`}
        aria-label="Vue grille"
      >
        <Grid className="w-4 h-4" />
      </button>
      <button
        onClick={() => handleViewModeChange('list')}
        className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow' : 'hover:bg-white/50'}`}
        aria-label="Vue liste"
      >
        <List className="w-4 h-4" />
      </button>
    </div>
  );

  return (
    <div className={className}>
      {/* View Mode Toggle */}
     

      {/* Products Grid/List */}
      <div className={`
        ${viewMode === 'grid' 
          ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
          : 'space-y-4'
        } gap-6
      `}>
        {products.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product}
            viewMode={viewMode}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;