import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, Receipt, CreditCard, TrendingUp, type LucideIcon } from 'lucide-react';

interface Action {
  icon: LucideIcon;
  label: string;
  path: string;
}

const QuickActions: React.FC = () => {
  const navigate = useNavigate();

  const actions: Action[] = [
    { icon: Send, label: 'Transferir', path: '/transfer' },
    { icon: Receipt, label: 'Pagar', path: '/payment' },
    { icon: CreditCard, label: 'Cartões', path: '/cards' },
    { icon: TrendingUp, label: 'Investir', path: '/home' },
  ];

  return (
    <div className="grid grid-cols-4 gap-3 pt-4 border-t border-gray-100">
      {actions.map((action, index) => {
        const Icon = action.icon;
        return (
          <button
            key={index}
            onClick={() => navigate(action.path)}
            className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <div className="bg-orange-100 p-3 rounded-full">
              <Icon className="text-orange-600" size={20} />
            </div>
            <span className="text-xs text-gray-700 font-medium">{action.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default QuickActions;