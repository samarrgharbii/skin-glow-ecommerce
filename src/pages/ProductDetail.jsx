// src/pages/ProductDetail.jsx
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, Truck, Shield, RefreshCw, Heart, Share2 } from 'lucide-react';

const ProductDetail = () => {
  useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('50ml');
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Mock product data
  const product = {
    id: 1,
    name: "Sérum Lumière Vitamine C",
    description: "Un sérum révolutionnaire à la vitamine C pure pour un éclat immédiat et durable.",
    longDescription: "Notre sérum à la vitamine C est formulé avec 20% d'acide ascorbique pur pour une efficacité maximale. Il aide à réduire les taches brunes, unifie le teint et protège la peau des dommages environnementaux. Sa texture légère pénètre rapidement sans laisser de résidu gras.",
    price: 49.90,
    originalPrice: 59.90,
    discount: 17,
    images: [
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800",
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800",
      "https://images.unsplash.com/photo-1556228578-6d3d8d43bb6b?w=800",
    ],
    rating: 4.8,
    reviewCount: 234,
    category: "Sérum",
    inStock: true,
    ingredients: "Aqua, Ascorbic Acid, Glycerin, Hyaluronic Acid, Vitamin E, Ferulic Acid",
    usage: "Appliquer 2-3 gouttes sur une peau propre et sèche le matin. Suivre avec une crème hydratante et un écran solaire.",
    benefits: [
      "Éclat immédiat",
      "Réduction des taches",
      "Protection anti-oxydante",
      "Texture non grasse"
    ],
    sizes: [
      { value: '30ml', price: 39.90 },
      { value: '50ml', price: 49.90 },
      { value: '100ml', price: 79.90 }
    ]
  };


  const features = [
    {
      icon: <Truck className="w-6 h-6" />,
      text: "Livraison gratuite dès 50€"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      text: "Paiement 100% sécurisé"
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      text: "Retour gratuit sous 30 jours"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="container-custom py-12">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-gray-600">
          <ol className="flex items-center space-x-2">
            <li><a href="/" className="hover:text-primary">Accueil</a></li>
            <li>›</li>
            <li><a href="/products" className="hover:text-primary">Produits</a></li>
            <li>›</li>
            <li><a href={`/category/${product.category}`} className="hover:text-primary">{product.category}</a></li>
            <li>›</li>
            <li className="text-gray-900 font-medium">{product.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            <div className="mb-4">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`border-2 rounded-lg overflow-hidden ${
                    selectedImage === index ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-24 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-4">
              {product.discount > 0 && (
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold mr-3">
                  -{product.discount}%
                </span>
              )}
              <span className="text-sm text-gray-500 uppercase">{product.category}</span>
            </div>

            <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center mb-6">
              <div className="flex items-center mr-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-600">({product.reviewCount} avis)</span>
              <span className="mx-4">•</span>
              <span className={`font-medium ${
                product.inStock ? 'text-green-600' : 'text-red-600'
              }`}>
                {product.inStock ? 'En stock' : 'Rupture de stock'}
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-700 mb-8 text-lg">{product.description}</p>

            {/* Benefits */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Bénéfices :</h3>
              <ul className="grid grid-cols-2 gap-3">
                {product.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Size Selection */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Format :</h3>
              <div className="flex space-x-4">
                {product.sizes.map((size) => (
                  <button
                    key={size.value}
                    onClick={() => setSelectedSize(size.value)}
                    className={`px-6 py-3 rounded-lg border-2 font-medium transition-colors ${
                      selectedSize === size.value
                        ? 'border-primary bg-red-50 text-primary'
                        : 'border-gray-300 text-gray-700 hover:border-primary'
                    }`}
                  >
                    {size.value}
                    <div className="text-sm font-normal mt-1">
                      {size.price.toFixed(2)}€
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-center space-x-4 mb-2">
                <span className="text-4xl font-bold text-primary">
                  {product.price.toFixed(2)}€
                </span>
                {product.discount > 0 && (
                  <span className="text-2xl text-gray-500 line-through">
                    {product.originalPrice.toFixed(2)}€
                  </span>
                )}
              </div>
              <p className="text-gray-600">TVA incluse</p>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex items-center space-x-6 mb-8">
              <div className="flex items-center border-2 border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 text-gray-600 hover:bg-gray-100"
                >
                  −
                </button>
                <span className="px-6 py-3 border-x-2 border-gray-300 font-medium">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 text-gray-600 hover:bg-gray-100"
                >
                  +
                </button>
              </div>

              <button
                className="flex-1 btn-primary py-3 text-lg"
                disabled={!product.inStock}
              >
                {product.inStock ? 'Ajouter au panier' : 'Rupture de stock'}
              </button>
            </div>

            {/* Wishlist & Share */}
            <div className="flex space-x-4 mb-8">
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`flex items-center justify-center space-x-2 px-6 py-3 rounded-lg border-2 ${
                  isWishlisted
                    ? 'border-primary bg-red-50 text-primary'
                    : 'border-gray-300 text-gray-700 hover:border-primary'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-primary' : ''}`} />
                <span>Wishlist</span>
              </button>
              
              <button className="flex items-center justify-center space-x-2 px-6 py-3 rounded-lg border-2 border-gray-300 text-gray-700 hover:border-primary">
                <Share2 className="w-5 h-5" />
                <span>Partager</span>
              </button>
            </div>

            {/* Features */}
            <div className="border-t border-gray-200 pt-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="text-primary">
                      {feature.icon}
                    </div>
                    <span className="text-gray-700">{feature.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8">
              {['description', 'ingredients', 'usage', 'reviews'].map((tab) => (
                <button
                  key={tab}
                  className="py-4 border-b-2 font-medium text-gray-600 hover:text-primary"
                >
                  {tab === 'description' && 'Description'}
                  {tab === 'ingredients' && 'Composition'}
                  {tab === 'usage' && "Mode d'emploi"}
                  {tab === 'reviews' && 'Avis clients'}
                </button>
              ))}
            </nav>
          </div>
          
          <div className="py-8">
            {/* Tab content would go here */}
            <p className="text-gray-700">{product.longDescription}</p>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8">
            Produits similaires
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Related products would go here */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;