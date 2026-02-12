// src/App.jsx
import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';

// Layout
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Navigation from './components/layout/Navigation';

// Pages
import Home from './pages/Home';
import ProductCatalog from './pages/ProductCatalog';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import About from './pages/About';
import Contact from './pages/Contact';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';

// Données mockées
import { featuredProducts } from './data/mockData';

function App() {
  const navigate = useNavigate();
  
  // État global SIMPLE
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showDemoNotice, setShowDemoNotice] = useState(true);
  
  // Charger les données au démarrage
  useEffect(() => {
    const loadData = () => {
      try {
        const savedCart = localStorage.getItem('skinGlowCart');
        const savedUser = localStorage.getItem('skinGlowUser');
        
        if (savedCart) {
          const parsedCart = JSON.parse(savedCart);
          // S'assurer que chaque élément a une quantité
          const cartWithQuantities = parsedCart.map(item => ({
            ...item,
            quantity: item.quantity || 1
          }));
          setCart(cartWithQuantities);
        }
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
        // Réinitialiser en cas d'erreur
        localStorage.removeItem('skinGlowCart');
        localStorage.removeItem('skinGlowUser');
      } finally {
        setIsLoading(false);
      }
    };
    
    loadData();
  }, []);
  
  // Sauvegarder le panier
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('skinGlowCart', JSON.stringify(cart));
    }
  }, [cart, isLoading]);
  
  // Fonctions globales
  const addToCart = (product) => {
    // Vérifier si le produit est déjà dans le panier
    const existingItemIndex = cart.findIndex(item => item.id === product.id);
    
    if (existingItemIndex > -1) {
      // Augmenter la quantité
      const updatedCart = [...cart];
      updatedCart[existingItemIndex] = {
        ...updatedCart[existingItemIndex],
        quantity: (updatedCart[existingItemIndex].quantity || 1) + 1
      };
      setCart(updatedCart);
    } else {
      // Ajouter le produit avec une quantité de 1
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };
  
  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };
  
  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart(cart.map(item => 
      item.id === productId ? { ...item, quantity } : item
    ));
  };
  
  const clearCart = () => {
    setCart([]);
  };
  
  const loginUser = (userData) => {
    const userWithDefaults = {
      ...userData,
      id: userData.id || Date.now(),
      createdAt: userData.createdAt || new Date().toISOString(),
      isDemo: true
    };
    
    setUser(userWithDefaults);
    localStorage.setItem('skinGlowUser', JSON.stringify(userWithDefaults));
  };
  
  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem('skinGlowUser');
    navigate('/');
  };
  
  // Calculer le total du panier
  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      return total + (item.price * (item.quantity || 1));
    }, 0);
  };
  
  // Calculer le nombre d'articles
  const getCartItemCount = () => {
    return cart.reduce((count, item) => count + (item.quantity || 1), 0);
  };
  
  // Gestion de la commande
  const handleOrderComplete = (orderData) => {
    // Sauvegarder la commande
    const savedOrders = JSON.parse(localStorage.getItem('skinGlowOrders') || '[]');
    savedOrders.push(orderData);
    localStorage.setItem('skinGlowOrders', JSON.stringify(savedOrders));
    
    // Vider le panier
    clearCart();
    
    // Rediriger vers la confirmation
    navigate(`/order-confirmation/${orderData.id}`);
  };
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement de SkinGlow...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header 
        cartCount={getCartItemCount()}
        cartTotal={getCartTotal()}
        user={user}
        onLogout={logoutUser}
      />
      <Navigation />
      
      <main className="flex-1">
        <Routes>
          <Route path="/" element={
            <Home 
              addToCart={addToCart} 
              featuredProducts={featuredProducts}
            />
          } />
          
          <Route path="/products" element={
            <ProductCatalog 
              addToCart={addToCart} 
            />
          } />
          
          <Route path="/products/:id" element={
            <ProductDetail 
              addToCart={addToCart}
            />
          } />
          
          <Route path="/cart" element={
            <Cart 
              cart={cart} 
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
              cartTotal={getCartTotal()}
            />
          } />
          
          <Route path="/checkout" element={
            <Checkout 
              cart={cart}
              user={user}
              cartTotal={getCartTotal()}
              onOrderComplete={handleOrderComplete}
              onClearCart={clearCart}
            />
          } />
          
          <Route path="/login" element={
            <Login 
              loginUser={loginUser}
              currentUser={user}
            />
          } />
          
          <Route path="/register" element={
            <Register 
              loginUser={loginUser}
              currentUser={user}
            />
          } />
          
          <Route path="/profile" element={
            <Profile 
              user={user} 
              logoutUser={logoutUser}
            />
          } />
          
          <Route path="/order-confirmation/:orderId" element={
            <OrderConfirmation />
          } />
          
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Route 404 */}
          <Route path="*" element={
            <div className="container mx-auto px-4 py-16 text-center">
              <h1 className="text-4xl font-bold mb-4">404</h1>
              <p className="text-gray-600 mb-8">Page non trouvée</p>
              <button
                onClick={() => navigate('/')}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Retour à l'accueil
              </button>
            </div>
          } />
        </Routes>
      </main>
      
      <Footer />
      
      {/* Notification pour mode démo */}
      {showDemoNotice && (
        <div className="fixed bottom-4 right-4 bg-yellow-100 border border-yellow-300 text-yellow-800 px-4 py-3 rounded-lg shadow-lg text-sm z-50 max-w-xs">
          <div className="flex justify-between items-start">
            <div>
              <span className="font-medium">🔧 Mode démo</span>
              <p className="mt-1">Les données sont stockées localement dans votre navigateur</p>
            </div>
            <button
              onClick={() => setShowDemoNotice(false)}
              className="ml-2 text-yellow-600 hover:text-yellow-800"
            >
              ×
            </button>
          </div>
        </div>
      )}
      
      {/* Bouton pour réafficher la notice */}
      {!showDemoNotice && (
        <button
          onClick={() => setShowDemoNotice(true)}
          className="fixed bottom-4 right-4 bg-yellow-100 border border-yellow-300 text-yellow-800 p-2 rounded-full shadow-lg text-sm z-50 hover:bg-yellow-200 transition"
          title="Afficher la notice démo"
        >
          🔧
        </button>
      )}
    </div>
  );
}

export default App;