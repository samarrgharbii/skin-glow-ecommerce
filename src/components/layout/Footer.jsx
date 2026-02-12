// src/components/layout/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Notre Histoire', path: '/about' },
    { name: 'Nos Produits', path: '/products' },
    { name: 'Blog Beauté', path: '/blog' },
    { name: 'Carrières', path: '/careers' },
  ];

  const customerService = [
    { name: 'Contactez-nous', path: '/contact' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Livraison', path: '/shipping' },
    { name: 'Retours', path: '/returns' },
  ];

  const policies = [
    { name: 'Politique de Confidentialité', path: '/privacy' },
    { name: 'Conditions Générales', path: '/terms' },
    { name: 'Politique de Cookies', path: '/cookies' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-2xl">S</span>
              </div>
              <div>
                <h2 className="text-2xl font-serif font-bold">SkinGlow</h2>
                <p className="text-gray-400 text-sm">Beauté Naturelle</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              Des produits de soins naturels pour une peau rayonnante et en bonne santé.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Navigation</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Service Client</h3>
            <ul className="space-y-3">
              {customerService.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3 text-gray-400">
                <MapPin className="w-5 h-5" />
                <span>123 Rue de la Beauté, Paris 75001</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone className="w-5 h-5" />
                <span>+33 1 23 45 67 89</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Mail className="w-5 h-5" />
                <span>contact@skinglow.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 SkinGlow. Tous droits réservés.
            </p>
            <div className="flex space-x-6">
              {policies.map((policy) => (
                <Link
                  key={policy.path}
                  to={policy.path}
                  className="text-gray-400 hover:text-primary text-sm transition-colors"
                >
                  {policy.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;