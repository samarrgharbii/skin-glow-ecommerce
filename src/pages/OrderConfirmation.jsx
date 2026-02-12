/* eslint-disable react-hooks/set-state-in-effect */
// src/pages/OrderConfirmation.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Button from "../components/common/Button";
import { CheckCircle } from "lucide-react";

const OrderConfirmation = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  
  useEffect(() => {
    // Récupérer la commande depuis localStorage
    const savedOrders = JSON.parse(localStorage.getItem('skinGlowOrders') || '[]');
    const foundOrder = savedOrders.find(o => o.id.toString() === orderId);
    setOrder(foundOrder);
  }, [orderId]);
  
  if (!order) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Commande non trouvée</h2>
        <Link to="/">
          <Button>Retour à l'accueil</Button>
        </Link>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto text-center">
        {/* Success icon */}
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>
        
        <h1 className="text-3xl font-bold mb-4">
          Commande confirmée !
        </h1>
        
        <p className="text-gray-600 mb-2">
          Merci pour votre commande #{order.id}
        </p>
        <p className="text-gray-600 mb-8">
          Un email de confirmation vous a été envoyé (simulation).
        </p>
        
        {/* Order details */}
        <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold mb-2">Résumé de la commande</h3>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>Numéro de commande:</span>
                  <span className="font-medium">#{order.id}</span>
                </div>
                <div className="flex justify-between">
                  <span>Date:</span>
                  <span>{new Date(order.date).toLocaleDateString('fr-FR')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total:</span>
                  <span className="font-bold">{order.total.toFixed(2)}€</span>
                </div>
                <div className="flex justify-between">
                  <span>Statut:</span>
                  <span className="text-green-600 font-medium">Confirmée</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-bold mb-2">Livraison</h3>
              <p>
                {order.shippingAddress.name}<br />
                {order.shippingAddress.address}<br />
                {order.shippingAddress.postalCode} {order.shippingAddress.city}<br />
                {order.shippingAddress.country}
              </p>
            </div>
          </div>
        </div>
        
        {/* Demo notice */}
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-8">
          <p className="text-blue-800">
            <strong>🔄 Mode démo :</strong> Cette commande est une simulation.
            Aucun produit ne sera expédié et aucun paiement n'a été effectué.
          </p>
        </div>
        
        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/products">
            <Button variant="outline">Continuer vos achats</Button>
          </Link>
          <Link to="/profile">
            <Button>Voir vos commandes</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;