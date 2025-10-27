import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { DollarSign, Send, CreditCard, Receipt } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface NavItem {
  path: string;
  label: string;
  icon: LucideIcon;
}

const BottomNavigation: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems: NavItem[] = [
    { path: '/home', label: 'Início', icon: DollarSign },
    { path: '/transfer', label: 'Transferir', icon: Send },
    { path: '/cards', label: 'Cartões', icon: CreditCard },
    { path: '/extract', label: 'Extrato', icon: Receipt },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-around py-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center gap-1 p-2 transition-colors ${
                  isActive ? 'text-orange-600' : 'text-gray-400'
                }`}
              >
                <div className={`p-2 rounded-full ${isActive ? 'bg-orange-100' : ''}`}>
                  <Icon size={22} />
                </div>
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BottomNavigation;