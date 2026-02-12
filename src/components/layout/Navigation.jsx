// src/components/layout/Navigation.jsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronRight } from 'lucide-react';

const Navigation = ({ items, onItemClick }) => {
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (menuId) => {
    setOpenMenus(prev => ({
      ...prev,
      [menuId]: !prev[menuId]
    }));
  };

  const renderMenuItem = (item, depth = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isActive = location.pathname === item.path || 
                     (item.exact ? false : location.pathname.startsWith(item.path));
    const isOpen = openMenus[item.id];

    return (
      <div key={item.id} className="relative">
        <div
          className={`flex items-center justify-between px-4 py-3 rounded-lg transition-colors cursor-pointer ${
            isActive
              ? 'bg-primary/10 text-primary'
              : 'text-gray-700 hover:bg-gray-100 hover:text-primary'
          }`}
          onClick={() => {
            if (hasChildren) {
              toggleMenu(item.id);
            } else {
              onItemClick?.();
            }
          }}
          style={{ paddingLeft: `${depth * 1.5 + 1}rem` }}
        >
          <div className="flex items-center space-x-3">
            {item.icon && <span className="text-lg">{item.icon}</span>}
            <span className="font-medium">{item.label}</span>
            {item.badge && (
              <span className={`px-2 py-1 text-xs rounded-full ${
                item.badge.type === 'new' 
                  ? 'bg-green-100 text-green-800'
                  : item.badge.type === 'sale'
                  ? 'bg-red-100 text-red-800'
                  : 'bg-blue-100 text-blue-800'
              }`}>
                {item.badge.text}
              </span>
            )}
          </div>
          
          {hasChildren && (
            <ChevronDown className={`w-4 h-4 transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`} />
          )}
          
          {!hasChildren && item.path && (
            <ChevronRight className="w-4 h-4 opacity-50" />
          )}
        </div>
        
        {hasChildren && isOpen && (
          <div className="ml-4 mt-1 space-y-1">
            {item.children.map(child => renderMenuItem(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <nav className="space-y-1">
      {items.map(item => renderMenuItem(item))}
    </nav>
  );
};

export default Navigation;