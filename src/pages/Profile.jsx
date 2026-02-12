// src/pages/Profile.jsx
import React, { useState } from 'react';
import { User, Package, Heart, Settings, LogOut } from 'lucide-react';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('orders');

  const tabs = [
    { id: 'orders', label: 'Mes Commandes', icon: <Package className="w-5 h-5" /> },
    { id: 'wishlist', label: 'Mes Favoris', icon: <Heart className="w-5 h-5" /> },
    { id: 'settings', label: 'Paramètres', icon: <Settings className="w-5 h-5" /> }
  ];

  const orders = [
    {
      id: 'CMD-2024-001',
      date: '15 Jan 2024',
      status: 'Livrée',
      total: 119.70,
      items: 3
    },
    {
      id: 'CMD-2024-002',
      date: '10 Jan 2024',
      status: 'Expédiée',
      total: 49.90,
      items: 1
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Marie Dubois</h3>
                  <p className="text-sm text-gray-600">marie.dubois@email.com</p>
                </div>
              </div>

              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
                
                <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
                  <LogOut className="w-5 h-5" />
                  <span>Déconnexion</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-2xl shadow-sm">
              {activeTab === 'orders' && (
                <div>
                  <div className="p-6 border-b border-gray-200">
                    <h2 className="text-2xl font-serif font-bold text-gray-900">
                      Mes Commandes
                    </h2>
                  </div>
                  
                  <div className="p-6">
                    {orders.map((order) => (
                      <div key={order.id} className="border border-gray-200 rounded-lg p-6 mb-4 last:mb-0">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="font-semibold text-gray-900">{order.id}</h4>
                            <p className="text-gray-600 text-sm">Commande du {order.date}</p>
                          </div>
                          <div className="text-right">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              order.status === 'Livrée' 
                                ? 'bg-green-100 text-green-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {order.status}
                            </span>
                            <p className="text-lg font-bold text-gray-900 mt-2">
                              {order.total.toFixed(2)}€
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <p className="text-gray-600">{order.items} article(s)</p>
                          <div className="space-x-4">
                            <button className="text-primary hover:text-primary-dark font-medium">
                              Voir les détails
                            </button>
                            <button className="text-primary hover:text-primary-dark font-medium">
                              Commander à nouveau
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'wishlist' && (
                <div>
                  <div className="p-6 border-b border-gray-200">
                    <h2 className="text-2xl font-serif font-bold text-gray-900">
                      Mes Favoris
                    </h2>
                  </div>
                  <div className="p-6 text-center">
                    <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Heart className="w-12 h-12 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">
                      Votre wishlist est vide
                    </h3>
                    <p className="text-gray-600 mb-8">
                      Ajoutez des produits à vos favoris pour les retrouver facilement
                    </p>
                    <button className="btn-primary">
                      Découvrir nos produits
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div>
                  <div className="p-6 border-b border-gray-200">
                    <h2 className="text-2xl font-serif font-bold text-gray-900">
                      Paramètres du compte
                    </h2>
                  </div>
                  
                  <div className="p-6 space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Informations personnelles
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Prénom
                          </label>
                          <input
                            type="text"
                            defaultValue="Marie"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Nom
                          </label>
                          <input
                            type="text"
                            defaultValue="Dubois"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email
                          </label>
                          <input
                            type="email"
                            defaultValue="marie.dubois@email.com"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Téléphone
                          </label>
                          <input
                            type="tel"
                            defaultValue="+33 6 12 34 56 78"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Adresse de livraison
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Adresse
                          </label>
                          <input
                            type="text"
                            defaultValue="123 Rue de la Beauté"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Ville
                            </label>
                            <input
                              type="text"
                              defaultValue="Paris"
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Code postal
                            </label>
                            <input
                              type="text"
                              defaultValue="75001"
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-gray-200">
                      <button className="btn-primary">
                        Enregistrer les modifications
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;