// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Star, Shield, Truck, RefreshCw, Award } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import Button from '../components/common/Button';
import ProductGrid from '../components/product/ProductGrid';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [timeLeft, setTimeLeft] = useState(86400); // 24h en secondes

  // Timer pour les offres
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const heroSlides = [
    {
      title: "La Beauté Naturelle",
      subtitle: "Redéfinie",
      description: "Découvrez des soins innovants qui allient tradition marocaine et science moderne",
      image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=1920",
      cta: "Découvrir",
      color: "from-primary/90 to-primary-dark/90"
    },
    {
      title: "Nouvelle Collection",
      subtitle: "Printemps 2024",
      description: "Des formules pures pour une peau radieuse et éclatante",
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1920",
      cta: "Voir la collection",
      color: "from-rose-600/90 to-pink-600/90"
    }
  ];

  const categories = [
    {
      name: "Soins Visage",
      image: "https://images.unsplash.com/photo-1570194065650-42217c6b6a17?w=400",
      count: 45,
      gradient: "from-primary/20 to-primary-dark/20"
    },
    {
      name: "Soins Corps",
      image: "https://images.unsplash.com/photo-1556228578-6d3d8d43bb6b?w=400",
      count: 32,
      gradient: "from-rose-500/20 to-pink-500/20"
    },
    {
      name: "Soins Homme",
      image: "https://images.unsplash.com/photo-1595428642968-54c5c5f8b3c4?w=400",
      count: 28,
      gradient: "from-blue-500/20 to-cyan-500/20"
    },
    {
      name: "Parfums",
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400",
      count: 15,
      gradient: "from-purple-500/20 to-violet-500/20"
    }
  ];

  const features = [
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Livraison Rapide",
      description: "Expédition sous 24-48h"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Paiement Sécurisé",
      description: "100% sécurisé"
    },
    {
      icon: <RefreshCw className="w-8 h-8" />,
      title: "Retours Gratuits",
      description: "30 jours pour changer d'avis"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Qualité Garantie",
      description: "Produits certifiés"
    }
  ];

  const testimonials = [
    {
      name: "Marie Dubois",
      role: "Client fidèle",
      content: "Les produits SkinGlow ont transformé ma peau. Je recommande !",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100"
    },
    {
      name: "Thomas Martin",
      role: "Première commande",
      content: "Service impeccable et produits de qualité. Je reviendrai !",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100"
    }
  ];

  // Données produits
  const featuredProducts = Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    name: `Produit Premium ${i + 1}`,
    description: "Description détaillée du produit",
    price: 39.90 + i * 10,
    discount: i % 3 === 0 ? 20 : 0,
    image: `https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&${i}`,
    rating: 4.5 + (i * 0.1),
    reviewCount: 120 + i * 20,
    isNew: i < 3
  }));

  return (
    <div className="min-h-screen">
      {/* Hero Carousel */}
      <section className="relative h-[600px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              currentSlide === index ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="absolute inset-0">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-r ${slide.color}`} />
            </div>
            
            <div className="relative h-full flex items-center">
              <div className="container-custom text-white">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center px-4 py-2 bg-white/20 rounded-full backdrop-blur-sm mb-6">
                    <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
                    <span className="text-sm font-medium">NOUVEAU</span>
                  </div>
                  
                  <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4">
                    {slide.title}
                    <span className="block text-white/90">{slide.subtitle}</span>
                  </h1>
                  
                  <p className="text-xl mb-8 text-white/90">
                    {slide.description}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      to="/products"
                      variant="primary"
                      size="lg"
                      icon={<ArrowRight className="w-5 h-5" />}
                    >
                      {slide.cta}
                    </Button>
                    
                    <Button
                      to="/about"
                      variant="secondary"
                      size="lg"
                    >
                      Notre histoire
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Carousel Controls */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentSlide === index
                  ? 'bg-white w-8'
                  : 'bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Aller au slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Flash Sale Banner */}
      <section className="bg-gradient-to-r from-primary-dark to-primary py-8">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between text-white">
            <div className="mb-4 md:mb-0">
              <h2 className="text-2xl font-bold mb-2">SOLDES FLASH ⚡</h2>
              <p className="opacity-90">Jusqu'à 50% de réduction</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <div className="text-3xl font-bold font-mono bg-white/20 px-4 py-2 rounded-lg">
                  {formatTime(timeLeft)}
                </div>
                <p className="text-sm opacity-90 mt-1">Temps restant</p>
              </div>
              
              <Button
                to="/products?filter=sale"
                variant="white"
                size="lg"
              >
                Profiter des soldes
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">
              Nos Catégories
            </h2>
            <p className="text-gray-600 text-lg">
              Découvrez nos collections spécialisées
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={`/category/${category.name.toLowerCase().replace(' ', '-')}`}
                className="group relative overflow-hidden rounded-2xl aspect-square"
              >
                <div className="absolute inset-0">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient}`} />
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                  <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm">{category.count} produits</span>
                    <ArrowRight className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-serif font-bold text-gray-900 mb-2">
                Produits en Vedette
              </h2>
              <p className="text-gray-600">Nos best-sellers du moment</p>
            </div>
            
            <Link
              to="/products"
              className="text-primary hover:text-primary-dark font-semibold flex items-center group"
            >
              Voir tout
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
          
          <ProductGrid products={featuredProducts.slice(0, 4)} />
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <div className="text-primary">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-red-50 text-primary rounded-full mb-4">
              <span className="w-2 h-2 bg-primary rounded-full mr-2 animate-pulse" />
              NOUVEAUTÉS
            </div>
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">
              Dernières Arrivées
            </h2>
            <p className="text-gray-600 text-lg">
              Découvrez nos nouveaux produits
            </p>
          </div>
          
          <ProductGrid products={featuredProducts.slice(4, 8)} />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold mb-4">
              Ce que disent nos clients
            </h2>
            <p className="text-gray-300">
              Rejoignez notre communauté de clients satisfaits
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm"
              >
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-gray-300 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < testimonial.rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-600'
                      }`}
                    />
                  ))}
                </div>
                
                <p className="text-gray-200 italic">"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-dark">
        <div className="container-custom text-center text-white">
          <h2 className="text-4xl font-serif font-bold mb-6">
            Restez Informé
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Inscrivez-vous à notre newsletter pour recevoir nos offres exclusives
          </p>
          
          <form className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Votre email"
              className="flex-1 px-6 py-3 rounded-lg border border-white/30 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white"
              required
            />
            <Button
              type="submit"
              variant="white"
              size="lg"
            >
              S'inscrire
            </Button>
          </form>
          
          <p className="text-sm mt-4 text-white/80">
            En vous inscrivant, vous acceptez notre politique de confidentialité
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;