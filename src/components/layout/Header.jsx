// src/components/layout/Header.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  User,
  Search,
  Menu,
  X,
  Heart,
  Globe
} from "lucide-react";
// import { useCart } from "../../contexts/CartContext"; // ❌ SUPPRIMER CETTE LIGNE
import Button from "../common/Button";

const Header = ({ cartCount = 0, user = null }) => { // ✅ Ajouter cartCount et user en props
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  // const { items } = useCart(); // ❌ SUPPRIMER
  
  // Calculer le nombre d'articles dans le panier
  // const cartCount = items?.length || 0; // ❌ SUPPRIMER
  
  const handleCartClick = () => {
    navigate("/cart");
  };

  const handleUserClick = () => {
    if (user) {
      navigate("/profile");
    } else {
      navigate("/login");
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top bar */}
      <div className="bg-blue-600 text-white text-sm py-2 px-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span>🎁 Livraison gratuite à partir de 50€</span>
            <span className="hidden md:inline">|</span>
            <span className="hidden md:inline">📞 01 23 45 67 89</span>
          </div>
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-1 hover:text-blue-200">
              <Globe size={16} />
              <span>FR | €</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <Link to="/" className="text-2xl font-bold text-blue-700">
              SkinGlow
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="font-medium hover:text-blue-600">
              Accueil
            </Link>
            <Link to="/products" className="font-medium hover:text-blue-600">
              Produits
            </Link>
            <Link to="/about" className="font-medium hover:text-blue-600">
              Notre Histoire
            </Link>
            <Link to="/contact" className="font-medium hover:text-blue-600">
              Contact
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <Search size={20} />
            </button>

            {/* Wishlist */}
            <button className="p-2 hover:bg-gray-100 rounded-full relative">
              <Heart size={20} />
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                0
              </span>
            </button>

            {/* User */}
            <button
              onClick={handleUserClick}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <User size={20} />
            </button>

            {/* Cart */}
            <button
              onClick={handleCartClick}
              className="p-2 hover:bg-gray-100 rounded-full relative"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button size="sm">Acheter</Button>
            </div>
          </div>
        </div>

        {/* Search bar */}
        {isSearchOpen && (
          <div className="mt-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Rechercher un produit..."
                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search
                size={20}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
              />
            </div>
          </div>
        )}
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="container mx-auto px-4 py-4 space-y-4">
            <Link
              to="/"
              className="block py-2 font-medium hover:text-blue-600"
              onClick={() => setIsMenuOpen(false)}
            >
              Accueil
            </Link>
            <Link
              to="/products"
              className="block py-2 font-medium hover:text-blue-600"
              onClick={() => setIsMenuOpen(false)}
            >
              Produits
            </Link>
            <Link
              to="/about"
              className="block py-2 font-medium hover:text-blue-600"
              onClick={() => setIsMenuOpen(false)}
            >
              Notre Histoire
            </Link>
            <Link
              to="/contact"
              className="block py-2 font-medium hover:text-blue-600"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
            <div className="pt-4 border-t">
              <Button className="w-full">Découvrir nos produits</Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;