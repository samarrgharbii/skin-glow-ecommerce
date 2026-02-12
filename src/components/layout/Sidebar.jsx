// src/components/layout/Sidebar.jsx
import React, { useState } from 'react';
import { X, Filter, Star, Tag, Clock, TrendingUp } from 'lucide-react';
import Navigation from './Navigation';

const Sidebar = ({ isOpen, onClose, filters, onFilterChange }) => {
  const [priceRange, setPriceRange] = useState(filters.priceRange || [0, 200]);
  const [selectedCategories, setSelectedCategories] = useState(filters.categories || []);
  const [selectedBrands, setSelectedBrands] = useState(filters.brands || []);
  const [minRating, setMinRating] = useState(filters.minRating || 0);

  const categories = [
    { id: 'visage', label: 'Soins Visage', count: 45, icon: '🌸' },
    { id: 'corps', label: 'Soins Corps', count: 32, icon: '🛁' },
    { id: 'homme', label: 'Soins Homme', count: 28, icon: '🧔' },
    { id: 'maquillage', label: 'Maquillage', count: 24, icon: '💄' },
    { id: 'parfums', label: 'Parfums', count: 15, icon: '✨' },
    { id: 'accessoires', label: 'Accessoires', count: 8, icon: '🎀' }
  ];

  const brands = [
    { id: 'skinglow', label: 'SkinGlow', count: 25 },
    { id: 'naturalia', label: 'Naturalia', count: 18 },
    { id: 'purebeauty', label: 'Pure Beauty', count: 12 },
    { id: 'organica', label: 'Organica', count: 8 }
  ];

  const ratings = [
    { value: 4, label: '4 étoiles et plus' },
    { value: 3, label: '3 étoiles et plus' },
    { value: 2, label: '2 étoiles et plus' },
    { value: 1, label: '1 étoile et plus' }
  ];

  const handleCategoryToggle = (categoryId) => {
    const newCategories = selectedCategories.includes(categoryId)
      ? selectedCategories.filter(id => id !== categoryId)
      : [...selectedCategories, categoryId];
    
    setSelectedCategories(newCategories);
    onFilterChange?.('categories', newCategories);
  };

  const handleBrandToggle = (brandId) => {
    const newBrands = selectedBrands.includes(brandId)
      ? selectedBrands.filter(id => id !== brandId)
      : [...selectedBrands, brandId];
    
    setSelectedBrands(newBrands);
    onFilterChange?.('brands', newBrands);
  };

  const handlePriceChange = (value) => {
    setPriceRange(value);
    onFilterChange?.('priceRange', value);
  };

  const handleRatingChange = (rating) => {
    setMinRating(rating);
    onFilterChange?.('minRating', rating);
  };

  const clearFilters = () => {
    setPriceRange([0, 200]);
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMinRating(0);
    
    onFilterChange?.('priceRange', [0, 200]);
    onFilterChange?.('categories', []);
    onFilterChange?.('brands', []);
    onFilterChange?.('minRating', 0);
  };

  const navigationItems = [
    {
      id: 'categories',
      label: 'Catégories',
      icon: '📁',
      children: categories.map(cat => ({
        id: cat.id,
        label: cat.label,
        path: `/category/${cat.id}`,
        badge: { text: cat.count, type: 'count' }
      }))
    },
    {
      id: 'trending',
      label: 'Tendances',
      icon: '🔥',
      children: [
        { id: 'new', label: 'Nouveautés', path: '/products?filter=new' },
        { id: 'best', label: 'Best Sellers', path: '/products?filter=best' },
        { id: 'sale', label: 'Promotions', path: '/products?filter=sale' }
      ]
    },
    {
      id: 'collections',
      label: 'Collections',
      icon: '🎨',
      children: [
        { id: 'summer', label: 'Collection Été', path: '/collection/summer' },
        { id: 'winter', label: 'Collection Hiver', path: '/collection/winter' },
        { id: 'luxury', label: 'Luxe & Prestige', path: '/collection/luxury' }
      ]
    }
  ];

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:sticky top-0 left-0 h-screen w-80 bg-white shadow-xl z-50
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:shadow-none lg:border-r lg:border-gray-200
      `}>
        <div className="h-full overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <Filter className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold text-gray-900">Filtres</h2>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-8">
            {/* Price Range */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center">
                <Tag className="w-4 h-4 mr-2" />
                Prix
              </h3>
              <div className="space-y-4">
                <input
                  type="range"
                  min="0"
                  max="200"
                  step="5"
                  value={priceRange[1]}
                  onChange={(e) => handlePriceChange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>0€</span>
                  <span>200€</span>
                </div>
                <div className="text-center">
                  <span className="text-lg font-semibold text-primary">
                    {priceRange[0]}€ - {priceRange[1]}€
                  </span>
                </div>
              </div>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">
                Catégories
              </h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <label
                    key={category.id}
                    className="flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(category.id)}
                        onChange={() => handleCategoryToggle(category.id)}
                        className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                      />
                      <span className="ml-3 text-gray-700 group-hover:text-primary">
                        {category.label}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {category.count}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Brands */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">
                Marques
              </h3>
              <div className="space-y-2">
                {brands.map((brand) => (
                  <label
                    key={brand.id}
                    className="flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand.id)}
                        onChange={() => handleBrandToggle(brand.id)}
                        className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                      />
                      <span className="ml-3 text-gray-700 group-hover:text-primary">
                        {brand.label}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {brand.count}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Rating */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center">
                <Star className="w-4 h-4 mr-2" />
                Note
              </h3>
              <div className="space-y-2">
                {ratings.map((rating) => (
                  <label
                    key={rating.value}
                    className="flex items-center cursor-pointer group"
                  >
                    <input
                      type="radio"
                      name="rating"
                      checked={minRating === rating.value}
                      onChange={() => handleRatingChange(rating.value)}
                      className="w-4 h-4 text-primary border-gray-300 focus:ring-primary"
                    />
                    <span className="ml-3 text-gray-700 group-hover:text-primary">
                      {rating.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center">
                <TrendingUp className="w-4 h-4 mr-2" />
                Navigation
              </h3>
              <Navigation 
                items={navigationItems}
                onItemClick={onClose}
              />
            </div>

            {/* Actions */}
            <div className="pt-6 border-t border-gray-200">
              <button
                onClick={clearFilters}
                className="w-full px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-colors"
              >
                Réinitialiser les filtres
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;