// src/components/product/ProductFilters.jsx
import React, { useState } from 'react';
import { Filter, X, ChevronDown, ChevronUp } from 'lucide-react';
import Button from '../common/Button';

const ProductFilters = ({ 
  filters = {},
  onFilterChange,
  categories = [],
  brands = [],
  className = ''
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [localFilters, setLocalFilters] = useState(filters);

  // Options de tri
  const sortOptions = [
    { value: 'featured', label: 'En vedette' },
    { value: 'newest', label: 'Plus récents' },
    { value: 'price-low', label: 'Prix croissant' },
    { value: 'price-high', label: 'Prix décroissant' },
    { value: 'rating', label: 'Meilleures notes' },
    { value: 'popular', label: 'Plus populaires' }
  ];

  // Tranches de prix
  const priceRanges = [
    { label: 'Tous les prix', min: 0, max: 200 },
    { label: 'Moins de 20€', min: 0, max: 20 },
    { label: '20€ - 50€', min: 20, max: 50 },
    { label: '50€ - 100€', min: 50, max: 100 },
    { label: 'Plus de 100€', min: 100, max: 200 }
  ];

  // Notes
  const ratings = [
    { value: 5, label: '5 étoiles' },
    { value: 4, label: '4 étoiles et plus' },
    { value: 3, label: '3 étoiles et plus' },
    { value: 2, label: '2 étoiles et plus' },
    { value: 1, label: '1 étoile et plus' }
  ];

  // Gestion des filtres
  const handleFilterChange = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  // Réinitialiser les filtres
  const resetFilters = () => {
    const resetFilters = {
      sort: 'featured',
      priceRange: [0, 200],
      categories: [],
      brands: [],
      minRating: 0,
      inStock: false,
      onSale: false
    };
    
    setLocalFilters(resetFilters);
    onFilterChange?.(resetFilters);
  };

  // Nombre de filtres actifs
  const activeFilterCount = Object.entries(localFilters).reduce((count, [key, value]) => {
    if (key === 'sort' && value === 'featured') return count;
    if (key === 'priceRange' && value[0] === 0 && value[1] === 200) return count;
    if (key === 'minRating' && value === 0) return count;
    if (Array.isArray(value) && value.length === 0) return count;
    if (value === false) return count;
    return count + 1;
  }, 0);

  return (
    <div className={`bg-white rounded-xl border border-gray-200 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <Filter className="w-5 h-5 text-primary" />
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Filtres</h3>
            <p className="text-sm text-gray-500">
              {activeFilterCount > 0 
                ? `${activeFilterCount} filtre(s) actif(s)` 
                : 'Aucun filtre actif'}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          {activeFilterCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={resetFilters}
              icon={<X className="w-4 h-4" />}
            >
              Réinitialiser
            </Button>
          )}
          
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 hover:bg-gray-100 rounded-lg lg:hidden"
          >
            {isExpanded ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Filters Content */}
      <div className={`${isExpanded ? 'block' : 'hidden lg:block'} p-6 space-y-8`}>
        {/* Sort */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-4">Trier par</h4>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
            {sortOptions.map((option) => (
              <label
                key={option.value}
                className="flex items-center cursor-pointer group"
              >
                <input
                  type="radio"
                  name="sort"
                  value={option.value}
                  checked={localFilters.sort === option.value}
                  onChange={(e) => handleFilterChange('sort', e.target.value)}
                  className="w-4 h-4 text-primary border-gray-300 focus:ring-primary"
                />
                <span className="ml-3 text-sm text-gray-700 group-hover:text-primary">
                  {option.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-4">Prix</h4>
          <div className="space-y-2">
            {priceRanges.map((range) => (
              <label
                key={range.label}
                className="flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center">
                  <input
                    type="radio"
                    name="priceRange"
                    checked={
                      localFilters.priceRange[0] === range.min && 
                      localFilters.priceRange[1] === range.max
                    }
                    onChange={() => handleFilterChange('priceRange', [range.min, range.max])}
                    className="w-4 h-4 text-primary border-gray-300 focus:ring-primary"
                  />
                  <span className="ml-3 text-sm text-gray-700 group-hover:text-primary">
                    {range.label}
                  </span>
                </div>
                {range.min > 0 && (
                  <span className="text-xs text-gray-500">
                    {range.min}€ - {range.max}€
                  </span>
                )}
              </label>
            ))}
          </div>
        </div>

        {/* Categories */}
        {categories.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Catégories</h4>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
              {categories.map((category) => (
                <label
                  key={category.id}
                  className="flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      checked={localFilters.categories?.includes(category.id)}
                      onChange={(e) => {
                        const newCategories = e.target.checked
                          ? [...(localFilters.categories || []), category.id]
                          : (localFilters.categories || []).filter(id => id !== category.id);
                        handleFilterChange('categories', newCategories);
                      }}
                      className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                    />
                    <span className="ml-3 text-sm text-gray-700 group-hover:text-primary">
                      {category.name}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {category.count}
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Brands */}
        {brands.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Marques</h4>
            <div className="space-y-2">
              {brands.map((brand) => (
                <label
                  key={brand.id}
                  className="flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      checked={localFilters.brands?.includes(brand.id)}
                      onChange={(e) => {
                        const newBrands = e.target.checked
                          ? [...(localFilters.brands || []), brand.id]
                          : (localFilters.brands || []).filter(id => id !== brand.id);
                        handleFilterChange('brands', newBrands);
                      }}
                      className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                    />
                    <span className="ml-3 text-sm text-gray-700 group-hover:text-primary">
                      {brand.name}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {brand.count}
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Rating */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-4">Note</h4>
          <div className="space-y-2">
            {ratings.map((rating) => (
              <label
                key={rating.value}
                className="flex items-center cursor-pointer group"
              >
                <input
                  type="radio"
                  name="rating"
                  checked={localFilters.minRating === rating.value}
                  onChange={() => handleFilterChange('minRating', rating.value)}
                  className="w-4 h-4 text-primary border-gray-300 focus:ring-primary"
                />
                <span className="ml-3 text-sm text-gray-700 group-hover:text-primary">
                  {rating.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Additional Filters */}
        <div className="space-y-4">
          <label className="flex items-center cursor-pointer group">
            <input
              type="checkbox"
              checked={localFilters.inStock || false}
              onChange={(e) => handleFilterChange('inStock', e.target.checked)}
              className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
            />
            <span className="ml-3 text-sm text-gray-700 group-hover:text-primary">
              En stock seulement
            </span>
          </label>

          <label className="flex items-center cursor-pointer group">
            <input
              type="checkbox"
              checked={localFilters.onSale || false}
              onChange={(e) => handleFilterChange('onSale', e.target.checked)}
              className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
            />
            <span className="ml-3 text-sm text-gray-700 group-hover:text-primary">
              En promotion seulement
            </span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default ProductFilters;