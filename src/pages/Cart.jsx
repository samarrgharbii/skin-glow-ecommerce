// src/pages/Cart.jsx
import { Link } from "react-router-dom";
import Button from "../components/common/Button";
// import { useCart } from "../contexts/CartContext"; // ❌ SUPPRIMER

const Cart = ({ cart = [], removeFromCart, updateQuantity }) => { // ✅ Ajouter en props
  // const { items, removeFromCart, updateQuantity, getTotalPrice } = useCart(); // ❌ SUPPRIMER
  
  // Calculer le total
  const getTotalPrice = () => {
    return cart.reduce((total, item) => {
      const price = item.price || 0;
      const quantity = item.quantity || 1;
      return total + (price * quantity);
    }, 0);
  };
  
  const totalPrice = getTotalPrice();
  // const items = cart; // Utiliser directement le prop

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <h2 className="text-2xl font-bold mb-4">Votre panier est vide</h2>
          <p className="text-gray-600 mb-8">
            Découvrez nos produits et trouvez les soins parfaits pour votre peau.
          </p>
          <Link to="/products">
            <Button>Explorer les produits</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Votre panier</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center border rounded-lg p-4">
              {/* Product image */}
              <div className="w-24 h-24 bg-gray-100 rounded-md flex items-center justify-center">
                {item.images?.[0] ? (
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-full h-full object-cover rounded-md"
                  />
                ) : (
                  <span className="text-gray-400">Image</span>
                )}
              </div>
              
              {/* Product details */}
              <div className="flex-1 ml-6">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center space-x-4">
                    {/* Quantity selector */}
                    <div className="flex items-center border rounded">
                      <button
                        className="px-3 py-1 hover:bg-gray-100"
                        onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                      >
                        -
                      </button>
                      <span className="px-3 py-1">{item.quantity || 1}</span>
                      <button
                        className="px-3 py-1 hover:bg-gray-100"
                        onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                      >
                        +
                      </button>
                    </div>
                    
                    <span className="font-bold">
                      {(item.price * (item.quantity || 1)).toFixed(2)}€
                    </span>
                  </div>
                  
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="border rounded-lg p-6 sticky top-8">
            <h2 className="text-xl font-bold mb-6">Résumé de la commande</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span>Sous-total</span>
                <span>{totalPrice.toFixed(2)}€</span>
              </div>
              <div className="flex justify-between">
                <span>Livraison</span>
                <span className="text-green-600">Gratuite</span>
              </div>
              <div className="border-t pt-4 flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>{totalPrice.toFixed(2)}€</span>
              </div>
            </div>
            
            <Link to="/checkout" className="block">
              <Button className="w-full">Passer la commande</Button>
            </Link>
            
            <div className="mt-6 text-sm text-gray-600 space-y-2">
              <p>✅ Livraison gratuite dès 50€</p>
              <p>✅ Retours gratuits sous 30 jours</p>
              <p>✅ Paiement sécurisé</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;