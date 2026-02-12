// src/pages/ProductCatalog.jsx
import React, { useState } from 'react';
import { Filter, Grid, List } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';

const ProductCatalog = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortBy, setSortBy] = useState('featured');

  // Données d'exemple
  const products = [
    {
      id: 1,
      name: "Sérum Lumière Vitamine C",
      description: "Un sérum puissant pour un éclat naturel immédiat",
      price: 49.90,
      originalPrice: 59.90,
      discount: 17,
      image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400",
      category: "Sérum",
      rating: 4.8,
      reviewCount: 234,
      isNew: true
    },
    {
      id: 2,
      name: "Crème Hydratante 24h",
      description: "Hydratation intense pour une peau souple toute la journée",
      price: 34.90,
      originalPrice: 39.90,
      discount: 13,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400",
      category: "Crème",
      rating: 4.6,
      reviewCount: 189,
      isNew: false
    },
    {
      id: 3,
      name: "Masque Détox Argile",
      description: "Purifie et revitalise les peaux fatiguées",
      price: 29.90,
      originalPrice: 0,
      discount: 0,
      image: "https://images.unsplash.com/photo-1556228578-6d3d8d43bb6b?w=400",
      category: "Masque",
      rating: 4.7,
      reviewCount: 156,
      isNew: true
    },
    {
      id: 4,
      name: "Contour des Yeux Fermeté",
      description: "Atténue cernes et poches pour un regard frais",
      price: 39.90,
      originalPrice: 49.90,
      discount: 20,
      image: "https://images.unsplash.com/photo-1570194065650-42217c6b6a17?w=400",
      category: "Soins Spécifiques",
      rating: 4.5,
      reviewCount: 134,
      isNew: false
    },
    {
      id: 5,
      name: "Huile Sèche Lumière",
      description: "Texture légère pour un éclat naturel sans gras",
      price: 42.90,
      originalPrice: 0,
      discount: 0,
      image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=400",
      category: "Huile",
      rating: 4.9,
      reviewCount: 203,
      isNew: true
    },
    {
      id: 6,
      name: "Gommage Doux Enzymatique",
      description: "Exfolie en douceur pour une peau lisse et radieuse",
      price: 24.90,
      originalPrice: 29.90,
      discount: 17,
      image: "https://images.unsplash.com/photo-1556228579-15cdc8d7b5e7?w=400",
      category: "Gommage",
      rating: 4.4,
      reviewCount: 98,
      isNew: false
    },
    {
      id: 7,
      name: "Brume Hydratante Aloe Vera",
      description: "Rafraîchit et hydrate instantanément",
      price: 18.90,
      originalPrice: 0,
      discount: 0,
      image: "https://images.unsplash.com/photo-1556228578-61d9b33684c5?w=400",
      category: "Brume",
      rating: 4.7,
      reviewCount: 112,
      isNew: true
    },
    {
      id: 8,
      name: "Crème Main Réparatrice",
      description: "Nourrit et protège les mains sèches",
      price: 22.90,
      originalPrice: 27.90,
      discount: 18,
      image: "https://images.unsplash.com/photo-1570194065650-42217c6b6a17?w=400",
      category: "Soins Mains",
      rating: 4.6,
      reviewCount: 87,
      isNew: false
    }
  ];

  const categories = [
    { name: "Sérum", count: 12 },
    { name: "Crème", count: 18 },
    { name: "Masque", count: 8 },
    { name: "Huile", count: 6 },
    { name: "Gommage", count: 5 },
    { name: "Brume", count: 4 },
    { name: "Soins Spécifiques", count: 9 }
  ];

  const sortOptions = [
    { value: 'featured', label: 'En vedette' },
    { value: 'newest', label: 'Plus récents' },
    { value: 'price-low', label: 'Prix croissant' },
    { value: 'price-high', label: 'Prix décroissant' },
    { value: 'rating', label: 'Meilleures notes' }
  ];

  const toggleCategory = (category) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const filteredProducts = products.filter(product => {
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    const matchesCategory = selectedCategories.length === 0 || 
      selectedCategories.includes(product.category);
    
    return matchesPrice && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-white">
      <div className="container-custom py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-2">
            Notre Collection
          </h1>
          <p className="text-gray-600">
            {filteredProducts.length} produits trouvés
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                  <Filter className="w-5 h-5 mr-2" />
                  Filtres
                </h2>
                <button
                  onClick={() => {
                    setPriceRange([0, 200]);
                    setSelectedCategories([]);
                  }}
                  className="text-sm text-primary hover:text-primary-dark"
                >
                  Réinitialiser
                </button>
              </div>

              {/* Price Filter */}
              <div className="mb-8">
                <h3 className="font-medium text-gray-900 mb-4">Prix</h3>
                <div className="space-y-4">
                  <input
                    type="range"
                    min="0"
                    max="200"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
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

              {/* Categories Filter */}
              <div className="mb-8">
                <h3 className="font-medium text-gray-900 mb-4">Catégories</h3>
                <div className="space-y-3">
                  {categories.map((category) => (
                    <label
                      key={category.name}
                      className="flex items-center justify-between cursor-pointer"
                    >
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(category.name)}
                          onChange={() => toggleCategory(category.name)}
                          className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                        />
                        <span className="ml-3 text-gray-700">{category.name}</span>
                      </div>
                      <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {category.count}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <h3 className="font-medium text-gray-900 mb-4">Note</h3>
                <div className="space-y-3">
                  {[4, 3, 2, 1].map((rating) => (
                    <label key={rating} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="rating"
                        className="w-4 h-4 text-primary border-gray-300 focus:ring-primary"
                      />
                      <span className="ml-3 text-gray-700">
                        {rating}+ étoiles et plus
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-red-50 text-primary' : 'text-gray-500 hover:text-primary'}`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-red-50 text-primary' : 'text-gray-500 hover:text-primary'}`}
                >
                  <List className="w-5 h-5" />
                </button>
                <span className="text-gray-600 hidden sm:block">
                  {filteredProducts.length} produits
                </span>
              </div>

              <div className="flex items-center space-x-4">
                <span className="text-gray-700">Trier par :</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-primary"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Products */}
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                : 'grid-cols-1'
            }`}>
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  viewMode={viewMode}
                />
              ))}
            </div>

            {/* Pagination */}
            {filteredProducts.length > 0 && (
              <div className="flex justify-center mt-12">
                <nav className="flex items-center space-x-2">
                  <button className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:border-primary hover:text-primary">
                    ←
                  </button>
                  {[1, 2, 3, 4, 5].map((page) => (
                    <button
                      key={page}
                      className={`w-10 h-10 flex items-center justify-center rounded-lg ${
                        page === 1
                          ? 'bg-primary text-white'
                          : 'border border-gray-300 hover:border-primary hover:text-primary'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  <button className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:border-primary hover:text-primary">
                    →
                  </button>
                </nav>
              </div>
            )}

            {/* Empty State */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Filter className="w-12 h-12 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  Aucun produit trouvé
                </h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  Essayez de modifier vos filtres ou de réinitialiser les critères de recherche.
                </p>
                <button
                  onClick={() => {
                    setPriceRange([0, 200]);
                    setSelectedCategories([]);
                  }}
                  className="btn-primary"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCatalog;