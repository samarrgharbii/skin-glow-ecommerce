// src/pages/Checkout.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import Card from "../components/common/Card";
// import { useCart } from "../contexts/CartContext"; // ❌ SUPPRIMER
// import { useAuth } from "../contexts/AuthContext"; // ❌ SUPPRIMER

const Checkout = ({ cart = [], user = null }) => { // ✅ Ajouter cart et user en props
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "France",
    cardNumber: "",
    cardExpiry: "",
    cardCVC: "",
  });
  const [loading, setLoading] = useState(false);
  
  // const { items, clearCart } = useCart(); // ❌ SUPPRIMER
  // const { user } = useAuth(); // ❌ SUPPRIMER
  
  // Charger les données utilisateur si disponibles
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        email: user.email || "",
        firstName: user.name?.split(' ')[0] || "",
      }));
    }
  }, [user]);
  
  // Calculer le total
  const calculateTotal = () => {
    return cart.reduce((total, item) => {
      return total + (item.price * (item.quantity || 1));
    }, 0);
  };
  
  const total = calculateTotal();
  const shipping = total > 50 ? 0 : 4.99;
  const finalTotal = total + shipping;
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  
  const handleNextStep = () => {
    // Validation basique
    if (step === 1) {
      if (!formData.firstName || !formData.lastName || !formData.email) {
        alert("Veuillez remplir tous les champs obligatoires");
        return;
      }
    }
    if (step === 2) {
      if (!formData.address || !formData.city || !formData.postalCode) {
        alert("Veuillez remplir l'adresse de livraison");
        return;
      }
    }
    setStep(step + 1);
  };
  
  const handlePreviousStep = () => {
    setStep(step - 1);
  };
  
  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Simulation de commande (pas de vrai paiement)
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Créer un numéro de commande aléatoire
      const orderNumber = Math.floor(100000 + Math.random() * 900000);
      
      // Sauvegarder la commande dans localStorage pour l'historique
      const order = {
        id: orderNumber,
        date: new Date().toISOString(),
        items: cart,
        total: finalTotal,
        shippingAddress: {
          name: `${formData.firstName} ${formData.lastName}`,
          address: formData.address,
          city: formData.city,
          postalCode: formData.postalCode,
          country: formData.country,
        },
        status: "confirmed",
      };
      
      // Sauvegarder dans localStorage
      const savedOrders = JSON.parse(localStorage.getItem('skinGlowOrders') || '[]');
      savedOrders.push(order);
      localStorage.setItem('skinGlowOrders', JSON.stringify(savedOrders));
      
      // Vider le panier (simulation)
      // clearCart(); // ❌ SUPPRIMER - On ne peut plus appeler cette fonction
      localStorage.removeItem('skinGlowCart');
      
      alert(`✅ Commande #${orderNumber} confirmée !\n\nCeci est une simulation. En production, un vrai système de paiement serait intégré.`);
      
      // Rediriger vers une page de confirmation
      navigate(`/order-confirmation/${orderNumber}`);
      
    } catch (error) {
      alert("Erreur lors de la commande : " + error.message);
    } finally {
      setLoading(false);
    }
  };
  
  // Si le panier est vide
  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Votre panier est vide</h2>
        <p className="text-gray-600 mb-8">
          Ajoutez des produits à votre panier avant de passer commande.
        </p>
        <Button onClick={() => navigate("/products")}>
          Voir les produits
        </Button>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Steps */}
        <div className="flex justify-between mb-12">
          {[1, 2, 3, 4].map((stepNumber) => (
            <div key={stepNumber} className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                step >= stepNumber 
                  ? "bg-blue-600 text-white" 
                  : "bg-gray-200 text-gray-500"
              }`}>
                {stepNumber}
              </div>
              <span className="text-sm">
                {stepNumber === 1 && "Informations"}
                {stepNumber === 2 && "Livraison"}
                {stepNumber === 3 && "Paiement"}
                {stepNumber === 4 && "Confirmation"}
              </span>
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmitOrder}>
              {/* Step 1: Personal Information */}
              {step === 1 && (
                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-6">Informations personnelles</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Prénom *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Nom *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium mb-1">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium mb-1">
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded"
                      />
                    </div>
                  </div>
                </Card>
              )}
              
              {/* Step 2: Shipping */}
              {step === 2 && (
                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-6">Adresse de livraison</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Adresse *
                      </label>
                      <input
                        type="text"
                        name="address"
                        required
                        value={formData.address}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">
                          Ville *
                        </label>
                        <input
                          type="text"
                          name="city"
                          required
                          value={formData.city}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border rounded"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">
                          Code postal *
                        </label>
                        <input
                          type="text"
                          name="postalCode"
                          required
                          value={formData.postalCode}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border rounded"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Pays
                      </label>
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded"
                      >
                        <option value="France">France</option>
                        <option value="Belgique">Belgique</option>
                        <option value="Suisse">Suisse</option>
                        <option value="Luxembourg">Luxembourg</option>
                      </select>
                    </div>
                  </div>
                </Card>
              )}
              
              {/* Step 3: Payment */}
              {step === 3 && (
                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-6">Paiement</h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
                      <p className="text-sm text-yellow-800">
                        <strong>⚠️ Mode démo :</strong> Aucun paiement réel ne sera effectué.
                        Utilisez les données de test pour continuer.
                      </p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Numéro de carte
                      </label>
                      <input
                        type="text"
                        name="cardNumber"
                        placeholder="4242 4242 4242 4242"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">
                          Date d'expiration
                        </label>
                        <input
                          type="text"
                          name="cardExpiry"
                          placeholder="MM/AA"
                          value={formData.cardExpiry}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border rounded"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">
                          CVC
                        </label>
                        <input
                          type="text"
                          name="cardCVC"
                          placeholder="123"
                          value={formData.cardCVC}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border rounded"
                        />
                      </div>
                    </div>
                    
                    {/* Données de test */}
                    <div className="mt-6 p-4 bg-gray-50 border rounded">
                      <h4 className="font-medium mb-2">💳 Données de test (Stripe)</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>Numéro: <code>4242 4242 4242 4242</code></li>
                        <li>Date: <code>12/34</code></li>
                        <li>CVC: <code>123</code></li>
                      </ul>
                    </div>
                  </div>
                </Card>
              )}
              
              {/* Step 4: Review */}
              {step === 4 && (
                <Card className="p-6">
                  <h3 className="text-xl font-bold mb-6">Récapitulatif</h3>
                  
                  {/* Order items */}
                  <div className="mb-6">
                    <h4 className="font-bold mb-3">Votre commande</h4>
                    <div className="space-y-3">
                      {cart.map(item => (
                        <div key={item.id} className="flex justify-between">
                          <span>
                            {item.name} x{item.quantity || 1}
                          </span>
                          <span>{(item.price * (item.quantity || 1)).toFixed(2)}€</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Shipping info */}
                  <div className="mb-6">
                    <h4 className="font-bold mb-3">Livraison</h4>
                    <p>
                      {formData.firstName} {formData.lastName}<br />
                      {formData.address}<br />
                      {formData.postalCode} {formData.city}<br />
                      {formData.country}
                    </p>
                  </div>
                  
                  {/* Terms */}
                  <div className="mt-6">
                    <label className="flex items-start">
                      <input type="checkbox" required className="mt-1 mr-2" />
                      <span className="text-sm">
                        J'accepte les conditions générales de vente et la politique de confidentialité
                      </span>
                    </label>
                  </div>
                </Card>
              )}
              
              {/* Navigation buttons */}
              <div className="flex justify-between mt-8">
                {step > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handlePreviousStep}
                  >
                    Retour
                  </Button>
                )}
                
                {step < 4 ? (
                  <Button
                    type="button"
                    onClick={handleNextStep}
                    className="ml-auto"
                  >
                    Continuer
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={loading}
                    className="ml-auto"
                  >
                    {loading ? "Traitement..." : "Confirmer la commande"}
                  </Button>
                )}
              </div>
            </form>
          </div>
          
          {/* Order summary sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-8">
              <h3 className="text-xl font-bold mb-6">Récapitulatif</h3>
              
              <div className="space-y-4">
                {/* Items */}
                <div>
                  <h4 className="font-medium mb-3">Produits</h4>
                  <div className="space-y-2">
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="flex-1 truncate">
                          {item.name} x{item.quantity || 1}
                        </span>
                        <span>{(item.price * (item.quantity || 1)).toFixed(2)}€</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span>Sous-total</span>
                    <span>{total.toFixed(2)}€</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Livraison</span>
                    <span className={shipping === 0 ? "text-green-600" : ""}>
                      {shipping === 0 ? "Gratuite" : `${shipping.toFixed(2)}€`}
                    </span>
                  </div>
                  {total < 50 && (
                    <div className="text-sm text-blue-600">
                      Ajoutez {(50 - total).toFixed(2)}€ pour la livraison gratuite
                    </div>
                  )}
                  <div className="border-t pt-2 flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>{finalTotal.toFixed(2)}€</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;