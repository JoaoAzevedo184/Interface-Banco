import React from 'react';
import { ChevronRight, FileText, BarChart3, CreditCard, type LucideIcon } from 'lucide-react';
import BackButton from '../components/BackButton';

interface CardAction {
  icon: LucideIcon;
  label: string;
}

const Cards: React.FC = () => {
  const cardActions: CardAction[] = [
    { icon: FileText, label: 'Ver fatura completa' },
    { icon: BarChart3, label: 'Alterar limite' },
    { icon: CreditCard, label: 'Cartão virtual' },
  ];

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <BackButton color="white" />
        <h2 className="text-2xl font-bold text-white">Meus Cartões</h2>
      </div>

      <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-black rounded-2xl shadow-2xl p-8 text-white">
        <div className="flex justify-between items-start mb-12">
          <div>
            <p className="text-sm text-gray-400 mb-1">Cartão de Crédito</p>
            <p className="text-xs text-gray-500">Mastercard Platinum</p>
          </div>
          <div className="flex gap-2">
            <div className="w-10 h-10 bg-red-500 rounded-full opacity-80"></div>
            <div className="w-10 h-10 bg-yellow-500 rounded-full opacity-80 -ml-6"></div>
          </div>
        </div>
        
        <div className="mb-8">
          <p className="text-2xl font-mono tracking-wider mb-6">•••• •••• •••• 8547</p>
          <div className="flex justify-between">
            <div>
              <p className="text-xs text-gray-400 mb-1">Nome</p>
              <p className="font-medium">RAFAEL SANTOS</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Validade</p>
              <p className="font-medium">08/28</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs text-gray-400">Limite disponível</p>
              <p className="text-xl font-bold">R$ 8.550,00</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400">Fatura atual</p>
              <p className="text-xl font-bold text-orange-400">R$ 1.450,00</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-6">
        <h3 className="font-bold text-lg text-gray-800 mb-4">Ações do cartão</h3>
        <div className="space-y-3">
          {cardActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Icon className="text-orange-600" size={20} />
                  <span className="font-medium text-gray-800">{action.label}</span>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Cards;
